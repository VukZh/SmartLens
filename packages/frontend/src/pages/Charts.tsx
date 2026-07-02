import { Container, Group, SegmentedControl, Title, Text, Center, Loader, SimpleGrid, Alert } from "@mantine/core";
import { useEffect, useMemo, useState } from "react";
import { GetCoinsQuery, useChartableSymbolsQuery, useGetAlertsQuery, useGetCoinsQuery } from "../generated/graphql.ts";
import { CandleChart } from "../components/CandleChart.tsx";
import { IconInfoCircle } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";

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

type FavCoin = GetCoinsQuery['getCoins']['items'][number];

export function Charts() {

  const [timeframe, setTimeframe] = useState('5m');

  const [noticeClosed, setNoticeClosed] = useState(false);

  const {data: coinsData, loading, error} = useGetCoinsQuery({
    variables: {
      filter: {
        onlyFavorites: true,
      },
      pagination: {
        page: 1,
        limit: 30,
      },
    },
    fetchPolicy: "cache-and-network",
  })

  const favorites: FavCoin[] = coinsData?.getCoins?.items || [];

  const {data: chartableData, loading: checking} = useChartableSymbolsQuery({
    variables: {
      symbols: favorites.map((favorite) => favorite.symbol),
    },
    skip: favorites.length === 0
  })

  const chartable = useMemo(() => new Set(chartableData?.chartableSymbols ?? []), [chartableData])

  const chartableFavorites = useMemo(() => favorites.filter(
    (favorite) => chartable.has(favorite.symbol)
  ), [favorites, chartable])

  const shown = useMemo(() => chartableFavorites.slice(0, 9), [chartableFavorites]);

  const excluded = useMemo(() => favorites.filter((favorite) => !chartable.has(favorite.symbol)), [chartable, favorites])

  useEffect(() => {
    if (chartableData && excluded.length) {
      notifications.show({
        color: 'orange',
        title: 'Not on Binance',
        message: excluded.map((coin) => coin.symbol.toUpperCase()).join(', '),
      })
    }
  }, [chartableData]);

  const {refetch: refetchAlerts} = useGetAlertsQuery({
    fetchPolicy: "cache-and-network",
  })

  useEffect(() => {
    const onFocus = () => refetchAlerts();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [refetchAlerts]);

  const cols = getCols(shown.length);
  const rows = Math.max(Math.ceil(shown.length / cols), 1);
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

      {(loading || checking) && shown.length === 0 && (
        <Center h={300}><Loader/></Center>
      )}

      {!loading && !checking && shown.length === 0 && (
        <Center h={300}>
          <Text c="dimmed">
            {favorites.length === 0
              ? 'No favorites added'
              : 'None of your favorites are on Binance'}
          </Text>
        </Center>
      )}

      {chartableFavorites.length > shown.length && !noticeClosed && (
        <Alert color="yellow" icon={<IconInfoCircle size={16}/>} mb="md" py="xs" withCloseButton
               onClose={() => setNoticeClosed(true)}>
          Showing {shown.length} of {chartableFavorites.length} chartable favorites — up to 9 charts at a time.
        </Alert>
      )}

      <SimpleGrid cols={{base: 1, sm: cols}} spacing="md">
        {
          shown.map((coin) => (
            <CandleChart key={coin.id} symbol={coin.symbol} name={coin.name} interval={timeframe}
                         height={chartHeight} coinId={coin.id}></CandleChart>
          ))
        }
      </SimpleGrid>

    </Container>
  );
}
