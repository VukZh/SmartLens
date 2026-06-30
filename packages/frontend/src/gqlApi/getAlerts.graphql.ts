import { gql } from "@apollo/client";

export const GET_ALERTS = gql`
    query GetAlerts {
        alerts {
            id
            symbol
            condition
            value
            active
            triggeredAt
            createdAt
        }
    }
`
