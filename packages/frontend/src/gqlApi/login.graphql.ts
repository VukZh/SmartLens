import { gql } from "@apollo/client";


export const LOGIN_MUTATION = gql`
    mutation Login($input: AuthInput!) {
        login(input: $input) {
            accessToken
            refreshToken
            user {
                id
                email
            }
        }
    }
`;
