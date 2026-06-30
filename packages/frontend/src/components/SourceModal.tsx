import {
  GetNewsSourcesQuery,
  useAddNewsSourceMutation,
  useDeleteNewsSourceMutation,
  useGetNewsSourcesQuery,
  useToggleNewsSourceMutation
} from "../generated/graphql.ts";
import { useState } from "react";
import { ActionIcon, Button, Group, Loader, Modal, Paper, Stack, Switch, Table, Text, TextInput } from "@mantine/core";
import { IconPlus, IconTrash } from "@tabler/icons-react";

export function SourceModal(
  {opened, onClose}: {opened: boolean, onClose: () => void}
) {

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");

  const {data, loading, error, refetch} = useGetNewsSourcesQuery();
  const [addNewsSource, {loading: adding}] = useAddNewsSourceMutation({
    onCompleted: () => {
      refetch();
      setName("");
      setUrl("");
    }
  });
  const [deleteNewsSource] = useDeleteNewsSourceMutation({
    onCompleted: () => {
      refetch();
    }
  });

  const [toggleNewsSource] = useToggleNewsSourceMutation();

  const sources: GetNewsSourcesQuery['getNewsSources'] = data?.getNewsSources ?? [];

  return (
    <Modal opened={opened} onClose={onClose}
           title={
             <Text fw={700}>
               Manage News Sources
             </Text>
           }
           size="lg"
           overlayProps={{
             backgroundOpacity: 0.5,
             blur: 3,
           }}
    >

      <Stack gap='md'>
        <Paper withBorder p='sm' bg='dark.9'>
          <Stack gap='xs'>
            <Text size='xs' fw={700} c='dimmed'>
              ADD NEW RSS FEED
            </Text>
            <Group gap='xs' align='flex-end'>
              <TextInput placeholder='Name (e.g. Cointelegraph)' value={name} onChange={(e) => setName(e.target.value)}
                         style={{flex: 1}} size='xs'/>
              <TextInput placeholder='RSS URL (e.g. https://cointelegraph.com/rss)' value={url}
                         onChange={(e) => setUrl(e.target.value)} style={{flex: 2}} size='xs'/>
              <Button onClick={() => addNewsSource({variables: {name, url}})} loading={adding} disabled={!name || !url}
                      size='xs'>
                <IconPlus size={16}/>
              </Button>
            </Group>
          </Stack>

          <div>
            <Table verticalSpacing='sm' highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Source</Table.Th>
                  <Table.Th w={80}>Active</Table.Th>
                  <Table.Th w={50}/>
                </Table.Tr>
              </Table.Thead>

              <Table.Tbody>

                {
                  sources.map((source) => (
                    <Table.Tr key={source.id}>
                      <Table.Td>
                        <Text size='sm' fw={500}>
                          {source.name}
                        </Text>
                        <Text size='10px' c='dimmed' truncate style={{maxWidth: '250px'}}>
                          {source.url}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Switch checked={source.isActive}
                                onChange={() => toggleNewsSource({variables: {id: source.id}})} size='sm'
                                style={{cursor: 'pointer'}}/>

                      </Table.Td>
                      <Table.Td>
                        <ActionIcon color='red' variant='subtle' onClick={() => {
                          if (confirm('Delete this source?')) deleteNewsSource({variables: {id: source.id}})
                        }}>                        <IconTrash size={16}/></ActionIcon>

                      </Table.Td>
                    </Table.Tr>
                  ))
                }

                {
                  loading && (
                    <Table.Tr>
                      <Table.Td colSpan={3} align='center'>
                        <Loader size='sm'/>
                      </Table.Td>
                    </Table.Tr>
                  )
                }
              </Table.Tbody>
            </Table>

          </div>

        </Paper>
        {error && <Text c='red' size='xs'>Error fetching news sources: {error.message}</Text>}
      </Stack>

    </Modal>
  )

}
