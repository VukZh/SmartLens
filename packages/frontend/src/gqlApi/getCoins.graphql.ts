import { gql } from '@apollo/client'

export const GET_COINS = gql`
    query GetCoins {
        getCoins {
            id
            name
            symbol
            image
            marketCapRank
            currentPrice
            priceChangePercentage1h
            priceChangePercentage24h
            priceChangePercentage7d
            marketCap
            volume24h
            fdv
            high24h
            low24h
            liquidityIndex
            circulatingSupplyPercentage
            marketCapChangePercentage24h
            sparkline
            isFavorite
        }
    }
`
