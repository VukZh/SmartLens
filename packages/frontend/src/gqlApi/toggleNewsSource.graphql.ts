import { gql } from "@apollo/client";

export const TOGGLE_NEWS_SOURCE = gql`
  mutation ToggleNewsSource($id: ID!) {
    toggleNewsSource(id: $id) {
      id
      isActive
    }
  }
`;
