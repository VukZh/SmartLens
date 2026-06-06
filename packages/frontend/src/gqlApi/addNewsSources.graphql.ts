import { gql } from "@apollo/client";

export const ADD_NEWS_SOURCE = gql`
  mutation AddNewsSource($name: String!, $url: String!) {
    addNewsSource(name: $name, url: $url) {
      id
    }
  }
`;
