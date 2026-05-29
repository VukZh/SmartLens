import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { SetContextLink } from "@apollo/client/link/context";
import { useAuthStore } from "../store/authStore";

const httpLink = new HttpLink({
  uri: 'http://localhost:3000/graphql',
});

const authLink = new SetContextLink((prevContext) => {
  const token = useAuthStore.getState().accessToken;
  return {
    headers: {
      ...prevContext.headers,
      Authorization: token ? `Bearer ${token}` : '',
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
