import { gql } from "@apollo/client";

export const GET_NEWS_SOURCES = gql`
  query GetNewsSources {
    getNewsSources {
      id
      name
      url
      isActive
    }
  }
`;
