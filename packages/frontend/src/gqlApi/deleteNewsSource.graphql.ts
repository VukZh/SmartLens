import { gql } from "@apollo/client";

export const DELETE_NEWS_SOURCE = gql`
  mutation DeleteNewsSource($id: ID!) {
    deleteNewsSource(id: $id)
  }
`
