import { gql } from "@apollo/client";

export const CREATE_ALERT = gql`
    mutation CreateAlert($coinId: String!, $condition: AlertCondition!, $value: Float!) {
        createAlert(coinId: $coinId, condition: $condition, value: $value) {
            id
        }
    }
`
