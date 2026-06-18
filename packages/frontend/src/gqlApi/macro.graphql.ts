import { gql } from "@apollo/client";

export const GET_MACRO = gql`
  query GetMacro {
    getGlobalMacro {
      dxy
      gold
      oil
      sp500
      russell
      nasdaq
      fearAndGreedIndex
      updatedAt
    }
    getEconomicCalendar {
      id
      title
      country
      date
      impact
      forecast
      previous
    }
  }
`;
