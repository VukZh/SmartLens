import { gql } from "@apollo/client";

export const DEL_ALERT = gql`
    mutation DeleteAlert($id: String!) {
        deleteAlert(id: $id)
    }
`
