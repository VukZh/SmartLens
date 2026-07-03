import { gql } from "@apollo/client";

export const GET_KLINES = gql`
    query CoinKlines ($symbol: String!, $interval: String!) {
        coinKlines(symbol: $symbol, interval: $interval) {
            time,
            open,
            high,
            low,
            close,
            volume,
        }
    }
`
