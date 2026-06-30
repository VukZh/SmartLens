import { Container, Group, SegmentedControl, Title, Text, Center, Loader, SimpleGrid, Alert } from "@mantine/core";
import { useEffect, useState } from "react";
import { GetCoinsQuery, useGetAlertsQuery, useGetCoinsQuery } from "../generated/graphql.ts";
import { CandleChart } from "../components/CandleChart.tsx";
import { IconInfoCircle } from "@tabler/icons-react";

const INTERVALS = [
  {value: '5m', label: '5m'},
  {value: '1h', label: '1h'},
  {value: '4h', label: '4h'},
  {value: '1d', label: '1d'},
]

const getCols = (n: number) => {
  if (n <= 1) return 1;
  if (n === 2) return 2;
  if (n === 3) return 3;
  if (n === 4) return 2;
  return 3;
}

export function Charts() {

  const [timeframe, setTimeframe] = useState('5m');

  const [noticeClosed, setNoticeClosed] = useState(false);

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

  const coins: GetCoinsQuery['getCoins']['items'] = data?.getCoins?.items || [];

  const {refetch: refetchAlerts} = useGetAlertsQuery({
    fetchPolicy: "cache-and-network",
  })

  useEffect(() => {
    const onFocus = () => refetchAlerts();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [refetchAlerts]);

  const total = data?.getCoins?.totalCount ?? 0;

  const cols = getCols(coins.length);
  const rows = Math.max(Math.ceil(coins.length / cols), 1);
  const chartHeight = `calc((100vh - ${rows === 3 ? 380 : rows === 2 ? 280 : 180}px) / ${rows})`

  return (
    <Container py="md" fluid>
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

      {total > coins.length && !noticeClosed && (
        <Alert color="yellow" icon={<IconInfoCircle size={16}/>} mb="md" py="xs" withCloseButton
               onClose={() => setNoticeClosed(true)}>
          Showing {coins.length} of {total} favorites — up to 9 charts are displayed at the same time.
        </Alert>
      )}

      <SimpleGrid cols={{base: 1, sm: cols}} spacing="md">
        {
          coins.map((coin) => (
            <CandleChart key={coin.id} symbol={coin.symbol} name={coin.name} interval={timeframe}
                         height={chartHeight} coinId={coin.id}></CandleChart>
          ))
        }
      </SimpleGrid>

    </Container>
  );
}
