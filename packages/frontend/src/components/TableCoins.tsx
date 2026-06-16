import { useGetCoinsQuery, useToggleFavoriteMutation } from "../generated/graphql.ts";
import {
  Table, Container, Text, Loader, Center,
  Button, Group, AppShell, Title,
  SegmentedControl, ActionIcon
} from "@mantine/core";
import { useAuthStore } from "../store/authStore.ts";
import { useCallback, useMemo, useState } from "react";
import { AiAnalyst } from "./AIAnalyst.tsx";
import { useLocalStorage } from "@mantine/hooks";
import { IconSettings, IconStar, IconStarFilled } from "@tabler/icons-react";
import { SourceModal } from "./SourceModal.tsx";
import { CoinRow } from "./CoinsRow.tsx";


const tooltipMarketHealthTranslations = {
  en: {
    title: "MARKET HEALTH ANALYSIS",
    liqTitle: "💧 LIQUIDITY (Market Depth)",
    liqDesc: "High % means it's safe to buy/sell large amounts. Low % means your trade might 'crash' the price.",
    volTitle: "⚡ VOLATILITY (Price Swing)",
    volDesc: (val: string) => `Daily range: ${val}%. High % = Rollercoaster (High risk/reward). Low % = Stable price.`
  },
  ru: {
    title: "АНАЛИЗ ЗДОРОВЬЯ РЫНКА",
    liqTitle: "💧 ЛИКВИДНОСТЬ (Глубина рынка)",
    liqDesc: "Высокий % означает безопасность крупных сделок. Низкий % — риск сильного влияния на цену.",
    volTitle: "⚡ ВОЛАТИЛЬНОСТЬ (Колебания цены)",
    volDesc: (val: string) => `Размах дня: ${val}%. Высокий % = «Американские горки» (Высокий риск/доход). Низкий % = Стабильная цена.`
  }
};

export function TableCoins() {
  const {data, loading, error} = useGetCoinsQuery({
    fetchPolicy: "cache-and-network",
  });
  const logout = useAuthStore(state => state.logout);

  const [selectedCoin, setSelectedCoin] = useState<string|null>(null)
  const [selectedCoinId, setSelectedCoinId] = useState<string|null>(null)

  const [showFavorite, setShowFavorite] = useState<boolean>(false);

  const filteredCoins = useMemo(() => {
    return data?.getCoins.filter((coin) => {
      return (!(showFavorite && !coin.isFavorite))
    })
  }, [data?.getCoins, showFavorite])

  const [handleToggleFavorite] = useToggleFavoriteMutation({
    optimisticResponse: (vars) => ({
      toggleFavorite: !filteredCoins?.find(coin => coin.id === vars.coinId)?.isFavorite
    }),
    update(cache, {data}, {variables}) {
      if (!variables?.coinId) return;
      cache.modify({
        id: cache.identify({__typename: 'Coin', id: variables.coinId}),
        fields: {
          isFavorite() {
            return data?.toggleFavorite
          }
        }
      });
    }
  })

  const [lang, setLang] = useLocalStorage<'en'|'ru'>({key: 'smartlens-lang', defaultValue: 'en'})
  const [sourcesOpened, setSourcesOpened] = useState(false);

  const handleAnalyse = useCallback((name: string, id: string) => {
    setSelectedCoin(name);
    setSelectedCoinId(id);
  }, []);

  const t = useMemo(() => {
    return lang === 'en' ? tooltipMarketHealthTranslations.en : tooltipMarketHealthTranslations.ru;
  }, [lang])

  if (loading) return <Center h="100vh"><Loader size="xl"/></Center>;
  if (error) return <Center h="100vh"><Text c="red">Error: {error.message}</Text></Center>;

  const rows = (filteredCoins ?? []).map((coin) => {
    return <CoinRow
      key={coin.id}
      coin={coin}
      onAnalyse={handleAnalyse}
      onToggle={handleToggleFavorite}
      t={t}
    />
  });

  return (
    <AppShell header={{height: 60}} padding="md">
      <AppShell.Header p="sm">
        <Container size="lg">
          <Group justify="space-between">
            <Title order={3}>SmartLens</Title>
            <Group gap="md">
              <Button variant={showFavorite ? "filled" : "light"} color="yellow" size="xs"
                      onClick={() => setShowFavorite(!showFavorite)}
                      leftSection={showFavorite ? <IconStarFilled size={12}/> : <IconStar size={12}/>}
              >
                {showFavorite ? 'Show All' : 'Show Favorites'}
              </Button>
            </Group>
            <Group gap="md">
              <SegmentedControl
                size="xs"
                value={lang}
                onChange={setLang}
                data={[{
                  label: 'EN',
                  value: 'en',
                }, {
                  label: 'RU',
                  value: 'ru',
                }]}
                color="blue"
              />
              <ActionIcon variant='subtle' c='gray' onClick={() => setSourcesOpened(true)} title="News Sources">
                <IconSettings size="20px"></IconSettings>
              </ActionIcon>
              <Button variant="light" color="red" size="xs" onClick={() => logout()}>
                Logout
              </Button>
            </Group>

          </Group>
        </Container>
      </AppShell.Header>

      <AppShell.Main>
        <Container size="xl" mt="md">
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th w={30}>#</Table.Th>
                <Table.Th>Asset</Table.Th>
                <Table.Th>Last 7 Days</Table.Th>
                <Table.Th>Market Cap Change (24h)</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>1h Change</Table.Th>
                <Table.Th>24h Change</Table.Th>
                <Table.Th>7d Change</Table.Th>
                <Table.Th>Market Cap / FDV</Table.Th>
                <Table.Th>Liquidity / Vol</Table.Th>
                <Table.Th w={100}>Circ. Supply</Table.Th>
                <Table.Th>Market Health</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </Container>
      </AppShell.Main>
      <SourceModal opened={sourcesOpened} onClose={() => setSourcesOpened(false)}/>
      <AiAnalyst coinName={selectedCoin} lang={lang} onClose={() => {
        setSelectedCoin(null);
        setSelectedCoinId(null);
      }} coinId={selectedCoinId}/>
    </AppShell>
  );
}
