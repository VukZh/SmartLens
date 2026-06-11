import { useGetCoinsQuery, useToggleFavoriteMutation } from "../generated/graphql.ts";
import {
  Table, Container, Image, Text, Loader, Center,
  Button, Group, AppShell, Title, Tooltip, Badge, Progress,
  Stack, SegmentedControl, ActionIcon
} from "@mantine/core";
import { useAuthStore } from "../store/authStore.ts";
import {
  ColorText,
  formatNumber,
  getLiquidityScore, getScoreColor,

  getVolatility, getVolatilityScore, getVolColor
} from "../lib/utils.tsx";
import { useState } from "react";
import { AiAnalyst } from "./AIAnalyst.tsx";
import { useLocalStorage } from "@mantine/hooks";
import { IconSettings, IconStar, IconStarFilled } from "@tabler/icons-react";
import { SourceModal } from "./SourceModal.tsx";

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
  const {data, loading, error} = useGetCoinsQuery();
  const logout = useAuthStore(state => state.logout);

  const [selectedCoin, setSelectedCoin] = useState<string|null>(null)
  const [selectedCoinId, setSelectedCoinId] = useState<string|null>(null)

  const [handleToggleFavorite] = useToggleFavoriteMutation({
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

  const [showFavorite, setShowFavorite] = useState<boolean>(false);

  const [lang, setLang] = useLocalStorage<'en'|'ru'>({key: 'smartlens-lang', defaultValue: 'en'})
  const [sourcesOpened, setSourcesOpened] = useState(false);

  if (loading) return <Center h="100vh"><Loader size="xl"/></Center>;
  if (error) return <Center h="100vh"><Text c="red">Error: {error.message}</Text></Center>;

  const filteredCoins = data?.getCoins.filter((coin) => {
    return (!(showFavorite && !coin.isFavorite))
  });

  const rows = (filteredCoins ?? []).map((coin) => {
    const marketData = coin.latestMarketData;
    const liq = marketData?.liquidityIndex || 0;
    const liqScore = getLiquidityScore(liq);
    const volValue = getVolatility(marketData?.high24h || 0, marketData?.low24h || 0, marketData?.price || 0);
    const volScore = getVolatilityScore(volValue)
    const t = lang === 'en' ? tooltipMarketHealthTranslations.en : tooltipMarketHealthTranslations.ru;

    return (
      <Table.Tr key={coin.id}>
        <Table.Td>
          <Group gap="sm">
            <ActionIcon variant='subtle' color={coin.isFavorite ? 'yellow' : 'gray'}
                        onClick={() => handleToggleFavorite({
                          variables: {coinId: coin.id}
                        })}>{
              coin.isFavorite ? <IconStarFilled size={18}/> : <IconStar size={18}/>
            }</ActionIcon>
            <Image src={coin.image || ''} w={24} h={24} fallbackSrc="https://placehold.co/24"/>
            <Text size="sm" fw={500}>{coin.name}</Text>
            <Text size="xs" c="dimmed">({coin.symbol.toUpperCase()})</Text>
            <Tooltip label="AI Analyse" position="right" openDelay={300} color="green">
              <ActionIcon variant='light' color='teal' onClick={() => {
                setSelectedCoin(coin.name);
                setSelectedCoinId(coin.id);
              }}>✨</ActionIcon>
            </Tooltip>

          </Group>
        </Table.Td>
        <Table.Td>
          <Text fw={700}>
            ${marketData?.price?.toLocaleString() || '0.00'}
          </Text>
        </Table.Td>
        <Table.Td>
          <ColorText num={marketData?.priceChangePercentage1h}/>
        </Table.Td>
        <Table.Td>
          <ColorText num={marketData?.priceChangePercentage24h}/>
        </Table.Td>
        <Table.Td>
          <ColorText num={marketData?.priceChangePercentage7d}/>
        </Table.Td>
        <Table.Td>
          <Tooltip label={`Exact: $${marketData?.marketCap?.toLocaleString() || '0.00'}`}>
            <Text size='sm'>
              {formatNumber(marketData?.marketCap)}
            </Text>
          </Tooltip>
          <Text size='xs' c='dimmed'>FDV: {formatNumber(marketData?.fdv)}</Text>
        </Table.Td>
        <Table.Td>
          <Text size='sm' fw={700}>{(marketData?.liquidityIndex || 0).toFixed(4)}</Text>
          <Text size='xs' c='dimmed'>Vol: {formatNumber(marketData?.volume24h)}</Text>
        </Table.Td>
        <Table.Td>
          <Badge variant="light" color={coin?.circulatingSupplyPercentage === 100 ? "gray" : "blue"}>
            {coin?.circulatingSupplyPercentage?.toFixed(1) || '0.0'}
          </Badge>
        </Table.Td>
        <Table.Td style={{minWidth: '150px'}}>
          <Tooltip
            multiline
            w={220}
            withArrow
            label={
              <Stack gap={6} p={4}>
                <Text size="xs" fw={700} c="blue">{t.title}</Text>

                <div>
                  <Text size="xs" fw={700}>{t.liqTitle}</Text>
                  <Text size="xs" c="dimmed">{t.liqDesc}
                  </Text>
                </div>

                <div>
                  <Text size="xs" fw={700}>{t.volTitle}</Text>
                  <Text size="xs" c="dimmed">
                    {t.volDesc(volValue.toFixed(1))}
                  </Text>
                </div>
              </Stack>
            }
          >
            <Stack gap={4}>
              <div>
                <Group justify="space-between" mb={2}>
                  <Text size="10px" fw={700} c="dimmed">LIQUIDITY</Text>
                  <Text size="10px" fw={700}>{liqScore.toFixed(0)}%</Text>
                </Group>
                <Progress value={liqScore} color={getScoreColor(liqScore)} size="sm" radius="xl"/>
              </div>

              <div>
                <Progress value={volScore} color={getVolColor(volScore)} size="sm" radius="xl"/>
                <Group justify="space-between" mt={2}>
                  <Text size="10px" fw={700} c="dimmed">VOLATILITY</Text>
                  <Text size="10px" fw={700}>{volValue.toFixed(1)}%</Text>
                </Group>
              </div>
            </Stack>
          </Tooltip>
        </Table.Td>
      </Table.Tr>
    )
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
        <Container size="lg" mt="md">
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Asset</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>1h Change</Table.Th>
                <Table.Th>24h Change</Table.Th>
                <Table.Th>7d Change</Table.Th>
                <Table.Th>Market Cap / FDV</Table.Th>
                <Table.Th>Liquidity / Vol</Table.Th>
                <Table.Th>Circ. Supply</Table.Th>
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
