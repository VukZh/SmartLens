import { useEffect, useState } from "react";
import { useMeQuery, useSetTelegramChatIdMutation } from "../generated/graphql.ts";
import { Button, Modal, Stack, Text, TextInput } from "@mantine/core";

interface Props {
  opened: boolean;
  onClose: () => void;
}

export function TelegramModal ({opened, onClose}: Props) {
  const {data} = useMeQuery();
  const [chatId, setChatId] = useState<string | null>(null);

  const [saveTelegramChatId, {loading}] = useSetTelegramChatIdMutation({
    refetchQueries: ['Me']
  })

  useEffect(() => {
    if (opened) {
      setChatId(data?.me?.telegramChatId || null)
    }
  }, [data?.me?.telegramChatId, opened])

  const handleSave = async () => {
    await saveTelegramChatId({variables: {chatId: chatId?.trim() || null}})
    onClose();
  }

  return (
    <Modal opened={opened} onClose={onClose} title="Telegram notification" centered>
    <Stack>
      <Text size='sm' c='dimmed'>
        Enter your Telegram chat ID to receive alert notifications. You can get your ID from the @userinfobot bot in Telegram.
      </Text>
      <TextInput
        label="Chat ID"
        placeholder="Enter your chat ID"
        value={chatId || ''}
        onChange={(e) => setChatId(e.target.value)}
      />
      <Button onClick={handleSave} loading={loading}>
        Save
      </Button>
    </Stack>
    </Modal>
  );


}
