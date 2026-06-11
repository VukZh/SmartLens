import { gql } from '@apollo/client'

export const TOGGLE_FAVORITE = gql`
    mutation ToggleFavorite($coinId: String!) {
        toggleFavorite(coinId: $coinId)
    }
`
