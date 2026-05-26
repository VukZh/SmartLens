import { useQuery } from "@apollo/client/react";
import { GET_COINS } from "../gql/getCoins.graphql.ts";
import { Center, Container, Group, Loader, Table, Title, Image, Text } from "@mantine/core";
import type { CoinInfo } from '@smartlens/shared'
import type { GetCoinsData } from "../lib/types.ts";

export function TableCoins() {
  const {data, loading, error} = useQuery<GetCoinsData>(GET_COINS);

  const coins = data?.getCoins || [];

  if (loading) return (
    <Center h="100vh">
      <Loader/>
    </Center>
  );
  if (error) return (
    <Center h="100vh">
      <p>Error: {error.message}</p>
    </Center>
  )
  return (
    <Container size="lg" py="xl">
      <Title mb="xl">Coins</Title>
      <Table verticalSpacing="sm" highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Asset</Table.Th>
            <Table.Th>Price</Table.Th>
            <Table.Th>24h Change</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {coins.map((coin: CoinInfo) => {
            const marketData = coin.latestMarketData;
            const isPositive = (marketData?.priceChangePercentage24h || 0) > 0;
            return (<Table.Tr
              key={coin.id}>
              <Table.Td>
                <Group gap="sm">
                  <Image src={coin.image} w='30' h='30' alt={coin.name}></Image>
                  <div>
                    <Text fw={700}>{coin.name}</Text>
                    <Text size="xs" c="dimmed">{coin.symbol.toUpperCase()}</Text>
                  </div>
                </Group>
              </Table.Td>
              <Table.Td
                fw={600}>{marketData?.price.toLocaleString(undefined, {minimumFractionDigits: 2}) || 'N/A'}</Table.Td>
              <Table.Td
                c={isPositive ? 'green' : 'red'}
              >{isPositive ? '+' : ''}{marketData?.priceChangePercentage24h?.toFixed(2) || '0.00'}%</Table.Td>
            </Table.Tr>)
          })}
        </Table.Tbody>
      </Table>
    </Container>
  );
}
