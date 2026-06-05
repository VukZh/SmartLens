import { gql } from "@apollo/client";

export const ASK_AI = gql`
  query AskAI($question: String!) {
    askAI(question: $question)
  }
`
