import { gql } from "@apollo/client";

export const ALERT_FIRED = gql`
    subscription AlertFired {
        alertFired {
            symbol
            price
            value
            condition
        }
    }
`;
