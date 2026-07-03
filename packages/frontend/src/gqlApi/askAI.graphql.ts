import { gql } from "@apollo/client";

export const ASK_AI = gql`
  query AskAI($question: String!, $coinId: String!) {
    askAI(question: $question, coinId: $coinId)
  }
`
