import { gql } from "@apollo/client";

export const REFRESH_TOKEN = gql`
  mutation RefreshToken($refreshToken: String!, $userId: String!) {
      refreshTokens(refreshToken: $refreshToken, userId: $userId) {
      accessToken
      refreshToken
      user {
        id
        email
      }
    }
  }
`
