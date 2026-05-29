import { gql } from '@apollo/client'

export const GET_COINS = gql`
    query GetCoins {
        getCoins {
            id
            name
            symbol
            image
            latestMarketData {
                price
                priceChangePercentage24h
            }
        }
    }
`
