import { ApolloClient, ApolloLink, HttpLink, InMemoryCache, Observable } from '@apollo/client';
import { useAuthStore } from "../store/authStore";
import { REFRESH_TOKEN } from "../gqlApi/refreshToken.graphql.ts";
import { GraphQLWsLink } from "@apollo/client/link/subscriptions";
import { createClient } from 'graphql-ws';
import { getMainDefinition } from "@apollo/client/utilities";

const WS_URL = import.meta.env.VITE_WS_URL;
const GQL_URL = import.meta.env.VITE_GQL_URL;

const httpLink = new HttpLink({
  uri: GQL_URL,
});

const authLink = new ApolloLink((operation, forward) => {
  const token = useAuthStore.getState().accessToken;
  operation.setContext(({headers = {}}) => ({
    headers: {
      ...headers,
      Authorization: token ? `Bearer ${token}` : '',
    },
  }));
  return forward(operation);
});

let pendingRefreshPromise: Promise<any>|null = null;

const errorLink = new ApolloLink((operation, forward) => {

  if (operation.operationName && ['RefreshToken', 'Login', 'Register'].includes(operation.operationName)) {
    return forward(operation);
  }

  return new Observable((observer) => {
    let handle: any;
    let isRefreshing = false;

    handle = forward(operation).subscribe({
      next: (result) => {
        const hasAuthError = result.errors?.some(
          (err) => {
            const msg = err.message.toLowerCase();
            return msg.includes('unauthorized') ||
              msg.includes('user not found') ||
              msg.includes('access denied') ||
              err.extensions?.code === 'UNAUTHENTICATED'
          }
        );

        if (hasAuthError) {
          isRefreshing = true;
          const {refreshToken, user, logout, setAuth} = useAuthStore.getState();

          if (!refreshToken || !user) {
            logout();
            observer.next(result);
            observer.complete();
            return;
          }

          if (!pendingRefreshPromise) {
            pendingRefreshPromise = apolloClient.mutate({
              mutation: REFRESH_TOKEN,
              variables: {
                refreshToken,
                userId: user.id,
              },
            }).then((res: any) => {
              pendingRefreshPromise = null;
              return res;
            }).catch((err: Error) => {
              pendingRefreshPromise = null;
              throw err;
            });
          }

          pendingRefreshPromise!.then(({data}: {data: any}) => {
            if (data?.refreshTokens) {
              const {
                accessToken: newAccessToken,
                refreshToken: newRefreshToken,
                user: newUser,
              } = data.refreshTokens;

              setAuth(newUser, newAccessToken, newRefreshToken);

              operation.setContext(({headers = {}}) => ({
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

const wsLink = new GraphQLWsLink(createClient({
  url: WS_URL,
  connectionParams: () => {
    const token = useAuthStore.getState().accessToken;
    return {
      Authorization: token ? `Bearer ${token}` : '',
    };
  }
}));

const httpChain = ApolloLink.from([authLink, errorLink, httpLink]);

const splitLink = ApolloLink.split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsLink,
  httpChain,
);

export const apolloClient: any = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
});
