import { ApolloClient, ApolloLink, HttpLink, InMemoryCache, Observable } from '@apollo/client';
import { useAuthStore } from "../store/authStore";
import { REFRESH_TOKEN } from "../gqlApi/refreshToken.graphql.ts";

const httpLink = new HttpLink({
  uri: 'http://localhost:3000/graphql',
});

const authLink = new ApolloLink((operation, forward) => {
  const token = useAuthStore.getState().accessToken;
  operation.setContext(({ headers = {} }) => ({
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : '',
    },
  }));
  return forward(operation);
});

const errorLink = new ApolloLink((operation, forward) => {
  return new Observable((observer) => {
    let handle: any;
    let isRefreshing = false;
    
    handle = forward(operation).subscribe({
      next: (result) => {
        const hasAuthError = result.errors?.some(
          (err) => err.message === 'Unauthorized' || err.extensions?.code === 'UNAUTHENTICATED'
        );

        if (hasAuthError) {
          isRefreshing = true;
          const { refreshToken, user, logout, setAuth } = useAuthStore.getState();
          
          if (!refreshToken || !user) {
            logout();
            observer.next(result);
            observer.complete();
            return;
          }

          apolloClient.mutate({
            mutation: REFRESH_TOKEN,
            variables: {
              refreshToken,
              userId: user.id,
            },
          })
          .then(({ data }: {data: any}) => {
            if (data?.refreshTokens) {
              const {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
                user: newUser,
              } = data.refreshTokens;

              setAuth(newUser, newAccessToken, newRefreshToken);

              operation.setContext(({ headers = {} }) => ({
                headers: {
                  ...headers,
                  Authorization: `Bearer ${newAccessToken}`,
                },
              }));

              forward(operation).subscribe(observer);
            } else {
              logout();
              observer.next(result);
              observer.complete();
            }
          })
          .catch((err: Error) => {
            logout();
            observer.error(err);
          });
        } else {
          observer.next(result);
        }
      },
      error: (err: Error) => observer.error(err),
      complete: () => {
        if (!isRefreshing) observer.complete()
      },
    });

    return () => {
      if (handle) handle.unsubscribe();
    };
  });
});

export const apolloClient: any = new ApolloClient({
  link: ApolloLink.from([authLink, errorLink, httpLink]),
  cache: new InMemoryCache(),
});
