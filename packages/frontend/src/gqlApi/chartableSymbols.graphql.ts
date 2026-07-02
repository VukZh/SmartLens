import { gql } from "@apollo/client";

export const CHARTABLE_SYMBOLS = gql`
  query ChartableSymbols ($symbols: [String!]!) {
      chartableSymbols(symbols: $symbols)
  }
`;
