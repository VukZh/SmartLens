import { gql } from "@apollo/client";

export const SET_TELEGRAM_CHAT_ID = gql`
    mutation SetTelegramChatId($chatId: String) {
        setTelegramChatId(chatId: $chatId)
    }
`
