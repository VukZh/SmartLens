import { Container, Group, SegmentedControl, Title, Text, Center, Loader, SimpleGrid } from "@mantine/core";
import { useState } from "react";
import { useGetCoinsQuery } from "../generated/graphql.ts";
import { CandleChart } from "../components/CandleChart.tsx";

const INTERVALS = [
  {value: '5m', label: '5m'},
  {value: '1h', label: '1h'},
  {value: '4h', label: '4h'},
  {value: '1d', label: '1d'},
]

export function Charts() {

  const [timeframe, setTimeframe] = useState('5m');

  const {data, loading, error} = useGetCoinsQuery({
    variables: {
      filter: {
        onlyFavorites: true,
      },
      pagination: {
        page: 1,
        limit: 9,
      },
    },
    fetchPolicy: "cache-and-network",
  })

  const coins = data?.getCoins?.items || [];

  return (
    <Container size="xl" py="md">
      <Group mb="md">
        <Title order={3}>Charts · Favorites</Title>
        <SegmentedControl
          value={timeframe}
          onChange={setTimeframe}
          data={INTERVALS}
        />
      </Group>

      {error && <Text c="red" mb="md">Error: {error.message}</Text>}

      {loading && coins?.length === 0 && <Center h={300}> <Loader/> </Center>}

      {!loading && !coins?.length && <Center h={300}> <Text c="dimmed">No favorites added</Text> </Center>}

      <SimpleGrid cols={{base: 1, md: 2, lg: 3}} spacing="md">
        {
          coins.map((coin) => (
            <CandleChart key={coin.id} symbol={coin.symbol} name={coin.name} interval={timeframe}></CandleChart>
          ))
        }
      </SimpleGrid>

    </Container>
  );
}
