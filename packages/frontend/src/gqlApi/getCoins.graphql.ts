import { gql } from '@apollo/client'

export const GET_COINS = gql`
    query GetCoins {
        getCoins {
            id
            name
            symbol
            image
            circulatingSupplyPercentage
            isFavorite
            marketCapRank
            marketCapChangePercentage24h
            sparkline
            latestMarketData {
                price
                priceChangePercentage24h
                priceChangePercentage1h
                priceChangePercentage7d
                marketCap
                volume24h
                fdv
                liquidityIndex
                marketCapRank
                high24h
                low24h
            }
        }
    }
`
