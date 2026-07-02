import { useGetCoinsQuery, useToggleFavoriteMutation } from "../generated/graphql.ts";
import {
  Table, Container, Text, Loader, Center,
  Button, Group, AppShell, Title,
  SegmentedControl, ActionIcon, Tooltip, Select, Menu
} from "@mantine/core";
import { useAuthStore } from "../store/authStore.ts";
import { useCallback, useMemo, useState } from "react";
import { AiAnalyst } from "../components/AIAnalyst.tsx";
import { useLocalStorage } from "@mantine/hooks";
import {
  IconBell,
  IconBrandTelegram,
  IconChartCandle,
  IconChevronDown,
  IconChevronUp,
  IconInfoCircle, IconLogout, IconSelector,
  IconSettings,
  IconStar,
  IconStarFilled, IconUserCircle
} from "@tabler/icons-react";
import { SourceModal } from "../components/SourceModal.tsx";
import { CoinRow } from "../components/CoinsRow.tsx";
import { MacroPanel } from "../components/MacroPanel.tsx";
import { TelegramModal } from "../components/TelegramModal.tsx";
import { AlertsModal } from "../components/AlertsModal.tsx";
import { ColumnFilter } from "../components/columnFilter.tsx";

export function TableCoins() {

  const logout = useAuthStore(state => state.logout);

  const [selectedCoin, setSelectedCoin] = useState<string|null>(null)
  const [selectedCoinId, setSelectedCoinId] = useState<string|null>(null)

  const [sortKey, setSortKey] = useState<string>('marketCapRank');
  const [sortOrder, setSortOrder] = useState<'asc'|'desc'>('asc');

  const [showFavorite, setShowFavorite] = useState<boolean>(false);

  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(50);

  const [telegramOpened, setTelegramOpened] = useState<boolean>(false);

  const [alertsOpened, setAlertsOpened] = useState<boolean>(false);

  const [minLiquidity, setMinLiquidity] = useState<number|null>(null);
  const [maxLiquidity, setMaxLiquidity] = useState<number|null>(null);
  const [minMarketCapChange, setMinMarketCapChange] = useState<number|null>(null);
  const [maxMarketCapChange, setMaxMarketCapChange] = useState<number|null>(null);

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  }

  const filter = useMemo(() => {
    const f: any = {};
    if (showFavorite) f.onlyFavorites = true;
    if (minMarketCapChange != null) f.minMarketCapChange = minMarketCapChange;
    if (maxMarketCapChange != null) f.maxMarketCapChange = maxMarketCapChange;
    if (minLiquidity != null) f.minLiquidity = minLiquidity / 100;
    if (maxLiquidity != null) f.maxLiquidity = maxLiquidity / 100;
    return f;
  }, [showFavorite, minMarketCapChange, maxMarketCapChange, minLiquidity, maxLiquidity]);

  const {data, previousData, loading, error} = useGetCoinsQuery({
    variables: {
      pagination: {
        page,
        limit
      },
      sort: {
        field: sortKey,
        order: sortOrder === 'asc' ? 'ASC' : 'DESC'
      },
      filter,
    },
    pollInterval: 60000,
    fetchPolicy: "cache-and-network",
  });


  const shown = data ?? previousData;
  const coins = shown?.getCoins?.items || [];
  const totalCoins = shown?.getCoins?.totalCount ?? 0;

  const [handleToggleFavorite] = useToggleFavoriteMutation({
    optimisticResponse: (vars: {coinId: string}) => ({
      toggleFavorite: !coins?.find((coin: {id: string}) => coin.id === vars.coinId)?.isFavorite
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

  const handleSort = (key: string) => {

    const actualKey = key === 'circulatingSupplyPercentage' ? 'circulatingSupply' : key;

    if (sortKey === actualKey) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(actualKey);
      setSortOrder('desc');
    }
    setPage(1);
  }

  if (loading && !data && !previousData) return <Center h="100vh"><Loader size="xl"/></Center>;
  if (error && !data) return <Center h="100vh"><Text c="red">Error: {error.message}</Text></Center>;

  const rows = (coins ?? []).map((coin: {id: string}) => {
    return <CoinRow
      key={coin.id}
      coin={coin}
      onAnalyse={handleAnalyse}
      onToggle={handleToggleFavorite}
    />
  });

  const ci = columnInfo(lang);

  return (
    <AppShell header={{height: 60}} padding="md" layout='alt'>
      <AppShell.Header p="sm">
        <Container fluid>
          <Group justify="space-between">
            <Title order={3}>SmartLens</Title>
            <Group gap="md">
              <Button variant={showFavorite ? "filled" : "light"} color="yellow" size="xs"
                      onClick={() => {
                        setShowFavorite(!showFavorite)
                        setPage(1)
                      }}
                      leftSection={showFavorite ? <IconStarFilled size={12}/> : <IconStar size={12}/>}
              >
                {showFavorite ? 'Show All' : 'Show Favorites'}
              </Button>
              <Button
                component="a"
                href="/charts"
                target="_blank"
                rel="noopener"
                variant="light" size="xs"
                leftSection={<IconChartCandle size={14}/>}
              >
                Charts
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

              <ActionIcon variant='subtle' c='gray' onClick={() => setAlertsOpened(true)} title="Alerts">
                <IconBell size="20px"></IconBell>
              </ActionIcon>

              <Menu shadow="md" width={200} position="bottom-end">
                <Menu.Target>
                  <ActionIcon variant='subtle' c='gray' title="Account">
                    <IconUserCircle size={22}/>
                  </ActionIcon>
                </Menu.Target>
                <Menu.Dropdown>
                  <Menu.Item onClick={() => setTelegramOpened(true)}
                             leftSection={<IconBrandTelegram size={16}/>}>Telegram</Menu.Item>
                  <Menu.Item
                    color='red.5'
                    onClick={() => logout()}
                    leftSection={<IconLogout size={16}
                    />}>Logout</Menu.Item>
                </Menu.Dropdown>


              </Menu>

            </Group>

          </Group>
        </Container>
      </AppShell.Header>
      <AppShell.Main>
        <Container fluid mt="md">
          <MacroPanel/>

          <Table verticalSpacing="sm" highlightOnHover layout="fixed" stickyHeader stickyHeaderOffset={60}>
            <colgroup>
              <col style={{width: '50px'}}/>
              <col style={{width: '180px'}}/>
              <col style={{width: '140px'}}/>
              <col style={{width: '210px'}}/>
              <col style={{width: '130px'}}/>
              <col style={{width: '100px'}}/>
              <col style={{width: '100px'}}/>
              <col style={{width: '100px'}}/>
              <col style={{width: '160px'}}/>
              <col style={{width: '175px'}}/>
              <col style={{width: '120px'}}/>
              <col style={{width: '160px'}}/>
            </colgroup>
            <Table.Thead>
              <Table.Tr>
                <SortableHeader label="#" sortKey="marketCapRank" currentSortKey={sortKey} sortOrder={sortOrder}
                                onSort={handleSort}/>
                <Table.Th>Asset</Table.Th>
                <Table.Th>Last 7 Days</Table.Th>
                <Table.Th>

                  Market Cap Change (24h
                    <ColumnFilter min={minMarketCapChange}
                                  max={maxMarketCapChange}
                                  onApply={(min, max) => {
                                    setMinMarketCapChange(min);
                                    setMaxMarketCapChange(max);
                                    setPage(1);
                                  }} suffix="%"/>



                </Table.Th>
                <Table.Th>Price</Table.Th>
                <SortableHeader label="1h Change" sortKey="priceChangePercentage1h" currentSortKey={sortKey}
                                sortOrder={sortOrder} onSort={handleSort}/>
                <SortableHeader label="24h Change" sortKey="priceChangePercentage24h" currentSortKey={sortKey}
                                sortOrder={sortOrder} onSort={handleSort}/>
                <SortableHeader label="7d Change" sortKey="priceChangePercentage7d" currentSortKey={sortKey}
                                sortOrder={sortOrder} onSort={handleSort}/>
                <Table.Th><HeaderInfo label="Market Cap / FDV" info={ci.mcap}/></Table.Th>
                <Table.Th>
                  <Group gap="xs">
                    <HeaderInfo label="Liquidity / Vol" info={ci.liquidity}/>
                    <ColumnFilter min={minLiquidity} max={maxLiquidity} onApply={(min, max) => {
                      setMinLiquidity(min);
                      setMaxLiquidity(max);
                      setPage(1);
                    }} suffix="%"/>
                  </Group>

                </Table.Th>
                <SortableHeader label="Circ. Supply" sortKey="circulatingSupplyPercentage" currentSortKey={sortKey}
                                sortOrder={sortOrder} onSort={handleSort}/>
                <Table.Th><HeaderInfo label="Market Health" info={ci.health}/></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>

          <Group justify="space-between" mt="xl" mb="xl">
            <Group gap="xs">
              <Text size="xs" c='dimmed'>Show per page</Text>
              <Select
                size="xs"
                w={80}
                value={String(limit)}
                onChange={(value) => handleLimitChange(Number(value))}
                data={['10', '25', '50', '100']}
                allowDeselect={false}
              />
            </Group>
            <Group gap="md">
              <Button variant="default" size="xs" onClick={() => {
                setPage(page => Math.max(1, page - 1))
              }} disabled={page === 1}>
                Prev
              </Button>
              <Text size='sm' fw={500}>
                {`Page ${page}`}
              </Text>
              <Button variant="default" size="xs" onClick={() => {
                setPage(page => page + 1)
              }} disabled={page >= Math.ceil(totalCoins / limit)}>
                Next
              </Button>
            </Group>

          </Group>

        </Container>
      </AppShell.Main>
      <AiAnalyst coinName={selectedCoin} lang={lang} onClose={() => {
        setSelectedCoin(null);
        setSelectedCoinId(null);
      }} coinId={selectedCoinId}/>
      <SourceModal opened={sourcesOpened} onClose={() => setSourcesOpened(false)}/>
      <TelegramModal opened={telegramOpened} onClose={() => setTelegramOpened(false)}/>
      <AlertsModal opened={alertsOpened} onClose={() => setAlertsOpened(false)}/>
    </AppShell>
  );
}

function HeaderInfo({label, info}: {label: string; info: string}) {
  return (
    <Group gap={4} wrap="nowrap">
      <span>{label}</span>
      <Tooltip multiline w={260} withArrow position="top"
               events={{hover: true, focus: true, touch: true}}
               label={<span style={{whiteSpace: 'pre-line'}}>{info}</span>}>
        <ActionIcon variant="transparent" size="xs" style={{cursor: 'help'}}>
          <IconInfoCircle size={24} color="cyan"/>
        </ActionIcon>
      </Tooltip>
    </Group>
  );
}

const columnInfo = (lang: 'en'|'ru') => {
  return lang === 'en' ? ({
    mcap: '🏦 Market Cap — value of coins in circulation.\n💎 FDV — value if all coins existed.\n⚠️ Big gap (FDV ≫ Cap) = many tokens still locked → possible future price dilution.',
    liquidity: '💧 Turnover = 24h volume ÷ market cap.\n✅ High % — active trading, easy to enter/exit.\n⚠️ Very low % — thin liquidity; big orders can move the price sharply.',
    supply: '🔓 Share of total tokens already in circulation.\n✅ 100% — fully unlocked, no future inflation.\n⏳ Low % — much is still locked and may be released over time.',
    health: '🩺 Combined risk snapshot.\n💧 LIQUIDITY — how safely you can trade size without moving the price.\n⚡ VOLATILITY — today’s high–low swing: higher = more risk and more reward.',

  }) : ({
    mcap: '🏦 Капитализация — стоимость монет в обороте.\n💎 FDV — стоимость, если бы существовали все монеты.\n⚠️ Большой разрыв (FDV ≫ Cap) = много токенов ещё заблокировано → возможное разводнение цены.',
    liquidity: '💧 Оборачиваемость = объём 24ч ÷ капитализация.\n✅ Высокий % — активная торговля, легко зайти/выйти.\n⚠️ Очень низкий % — слабая ликвидность; крупная заявка резко двигает цену.',
    supply: '🔓 Доля всех токенов, уже находящихся в обороте.\n✅ 100% — полностью разлочен, инфляции нет.\n⏳ Низкий % — много ещё заблокировано и может выходить со временем.',
    health: '🩺 Сводный снимок риска.\n💧 ЛИКВИДНОСТЬ — насколько безопасно торговать объёмом, не двигая цену.\n⚡ ВОЛАТИЛЬНОСТЬ — дневной размах макс–мин: выше = больше риск и потенциал.',

  })
};

function SortableHeader({label, sortKey, currentSortKey, sortOrder, onSort}: any) {
  const isSorted = sortKey === currentSortKey;

  return (
    <Table.Th
      onClick={() => onSort(sortKey)}
      style={{cursor: 'pointer', userSelect: 'none'}}
    >
      <Group gap={4} wrap="nowrap" align='center'>
        <Text size="sm" fw={700}>{label}</Text>
        <div style={{display: 'inline-flex', flexShrink: 0}}>
          {isSorted ? (
            sortOrder === 'asc' ? <IconChevronUp size={16} color='cyan'/> : <IconChevronDown size={16} color='cyan'/>
          ) : (
            <IconSelector size={18}/>
          )}
        </div>

      </Group>
    </Table.Th>
  );
}
