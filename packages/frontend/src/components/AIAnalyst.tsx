import {
  ActionIcon,
  Divider,
  Drawer,
  Group,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Typography
} from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { useAskAiLazyQuery } from "../generated/graphql.ts";
import { IconSend } from "@tabler/icons-react";

interface Message {
  role: 'assistant'|'user';
  content: string;
}


interface AiAnalystProps {
  coinId: string|null;
  coinName: string|null;
  onClose: () => void;
  lang: 'en'|'ru'
}

export function AiAnalyst({coinId, coinName, onClose, lang}: AiAnalystProps) {

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const viewPort = useRef<HTMLDivElement>(null)

  const [askAI, {data, loading, error}] = useAskAiLazyQuery({fetchPolicy: 'network-only'});

  useEffect(() => {
    viewPort.current?.scrollTo({top: viewPort.current?.scrollHeight, behavior: 'smooth'});
  }, [messages, loading]);

  useEffect(() => {
    if (data?.askAI) {
      setMessages(prev => {
        if (prev[prev.length - 1]?.content === data.askAI) return prev;
        return [...prev, {role: 'assistant', content: data.askAI}];
      });
    }
  }, [data]);

  useEffect(() => {
    if (coinId) {
      setMessages([])
      const promptLanguage = lang === 'en' ? 'English' : 'Russian';
      const initialQuestion = `Provide a detailed market analysis for ${coinName} in ${promptLanguage} language based on current data and news.`;
      askAI({variables: {question: initialQuestion, coinId}});
    }
  }, [coinId]);

  const handleSend = () => {
    if (!input.trim() || !coinId) return;
    setMessages(prev => [...prev, {role: 'user', content: input}]);

    askAI({variables: {question: input, coinId: coinId}});
    setInput('');
  };

  // useEffect(() => {
  //   if (coinName) {
  //     const promptLanguage = lang === 'en' ? 'English' : 'Russian';
  //     askAI({variables: {question: `Provide a detailed market analysis for ${coinName} in ${promptLanguage} language based on current data and news.`}});
  //   }
  // }, [coinName, askAI]);

  return (
    <Drawer opened={!!coinId} onClose={onClose} title={
      <Group gap='xs'>
        <Text size='xl' fw={900} variant='gradient' gradient={{from: 'blue', to: 'cyan'}}>
          SmartLens AI
        </Text>
        <Text size='sm' c='dimmed' fw={500}>
          {lang === 'en' ? `AI Insights: ${coinName}` : `Аналитика на базе ИИ: ${coinName}`}
        </Text>
      </Group>
    }
            position='right'
            size='xl'
            padding='md'
            overlayProps={{
              backgroundOpacity: 0.5,
              blur: 4
            }}
    >
      <Stack h='calc(100vh - 100px)' justify='space-between'>
        <ScrollArea h="calc(100vh - 80px)" viewportRef={viewPort} style={{flex: 1}}>
          <Stack gap="md" p='xs' key={coinName}>


            <Group justify='space-between' align='flex-end'>
              <div>
                <Text size="xs" c='dimmed' tt='uppercase' fw={700}>
                  Asset under analysis
                </Text>
                <Text size="lg" fw={700}>{coinName}</Text>
              </div>
              <Text size="xs" c='dimmed'>Session started: {new Date().toLocaleTimeString()}</Text>

            </Group>

            <Divider/>

            {messages.map(
              (msg, i) => (


                <Paper key={i} p='sm' withBorder
                       bg={msg.role === 'user' ? 'dark.6' : 'var(--mantine-color-blue-light)'}
                       style={{alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '90%'}}
                >
                  <Typography>
                    <div style={{lineHeight: 1.7, fontSize: '15px'}}>
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </Typography>
                </Paper>
              )
            )
            }
            {
              loading && (
                <Group>
                  <Loader size='sm' type='dots'/>
                  <Text size='xs' c='dimmed'>AI is thinking...</Text>
                </Group>
              )
            }

            {
              error && (
                <Text size='xs' bg='red.0' p='md' c='red' style={{borderRadius: '8px'}}>❌ Error: {error.message}</Text>
              )
            }
          </Stack>
        </ScrollArea>

        <Group p='xs' style={{borderTop: '1px solid var(--mantine-color-gray-2)'}}>
          <TextInput placeholder="Ask AI something..." value={input} onChange={(e) => setInput(e.target.value)}
                     style={{flex: 1}}
                     onKeyDown={(e) => {
                       e.key === 'Enter' && handleSend();
                     }}
                     disabled={loading}/>
          <ActionIcon size='lg' variant='filled' c='blue' onClick={() => handleSend()} loading={loading}>
            <IconSend size={18}/>
          </ActionIcon>

        </Group>

      </Stack>

    </Drawer>
  )

}
