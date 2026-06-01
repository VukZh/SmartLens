import { useGetCoinsQuery } from "../generated/graphql.ts";
import { 
  Table, Container, Image, Text, Loader, Center, 
  Button, Group, AppShell, Title 
} from "@mantine/core";
import { useAuthStore } from "../store/authStore.ts";

export function TableCoins() {
  const { data, loading, error } = useGetCoinsQuery();
  const logout = useAuthStore(state => state.logout);

  if (loading) return <Center h="100vh"><Loader size="xl" /></Center>;
  if (error) return <Center h="100vh"><Text c="red">Error: {error.message}</Text></Center>;

  const rows = data?.getCoins.map((coin) => (
    <Table.Tr key={coin.id}>
      <Table.Td>
        <Group gap="sm">
          <Image src={coin.image || ''} w={24} h={24} fallbackSrc="https://placehold.co/24" />
          <Text size="sm" fw={500}>{coin.name}</Text>
          <Text size="xs" c="dimmed">({coin.symbol.toUpperCase()})</Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Text fw={700}>
          ${coin.latestMarketData?.price?.toLocaleString() || '0.00'}
        </Text>
      </Table.Td>
      <Table.Td>
        <Text c={(coin.latestMarketData?.priceChangePercentage24h || 0) >= 0 ? 'green' : 'red'} fw={500}>
          {coin.latestMarketData?.priceChangePercentage24h?.toFixed(2)}%
        </Text>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <AppShell header={{ height: 60 }} padding="md">
      <AppShell.Header p="sm">
        <Container size="lg">
          <Group justify="space-between">
            <Title order={3}>SmartLens</Title>
            <Button variant="light" color="red" size="xs" onClick={() => logout()}>
              Logout
            </Button>
          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="lg" mt="md">
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Asset</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>24h Change</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
