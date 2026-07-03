import { gql } from "@apollo/client";

export const REGISTER_MUTATION = gql`
  mutation Register($input: AuthInput!) {
    register(input: $input) {
      user {
        id
        email
      }
      accessToken
      refreshToken
    }
  }
`;
