import React from "react";
import {
  ActionIcon,
  Badge,
  Group,
  Image,
  Progress,
  Stack,
  Table,
  Text,
  Tooltip
} from "@mantine/core";
import { IconStar, IconStarFilled } from '@tabler/icons-react';
import {
  ColorText,
  formatNumber,
  getScoreColor,
  getVolColor,
  getLiquidityScore,
  getVolatility,
  getVolatilityScore,
  formatPrice
} from "../lib/utils.tsx";
import { SparkTrend } from "./SparkTrend.tsx";


export const CoinRow = React.memo(({coin, onToggle, onAnalyse}: any) => {
  const marketData = coin.latestMarketData;

  const volValue = getVolatility(
    marketData?.high24h || 0,
    marketData?.low24h || 0,
    marketData?.price || 0
  );
  const liq = marketData?.liquidityIndex || 0;
  const liqScore = getLiquidityScore(liq);
  const volScore = getVolatilityScore(volValue);

  return (
    <Table.Tr>
      <Table.Td>
        <Text size='sm' c='dimmed' fw={700}>{coin?.marketCapRank || '-'}</Text>
      </Table.Td>
      <Table.Td style={{minWidth: '300px'}}>
        <Group gap="sm">
          <ActionIcon
            variant='subtle'
            color={coin.isFavorite ? 'yellow' : 'gray'}
            onClick={() => onToggle({variables: {coinId: coin.id}})}
          >
            {coin.isFavorite ? <IconStarFilled size={18}/> : <IconStar size={18}/>}
          </ActionIcon>

          <Image
            src={coin.image || ''}
            w={24} h={24}
            fallbackSrc="https://placehold.co/24"
          />

          <Stack gap={0}>
            <Text size="sm" fw={500}>{coin.name}</Text>
            <Text size="xs" c="dimmed">{coin.symbol.toUpperCase()}</Text>
          </Stack>

          <Tooltip label="AI Analyse" position="right" openDelay={300} color="green">
            <ActionIcon
              variant='light'
              color='teal'
              onClick={() => onAnalyse(coin.name, coin.id)}
            >
              ✨
            </ActionIcon>
          </Tooltip>
        </Group>
      </Table.Td>

      <Table.Td>
        <SparkTrend data={coin?.sparkline || []} color={marketData?.priceChangePercentage7d > 0 ? 'green' : 'red'}/>
      </Table.Td>

      <Table.Td>
        <ColorText num={coin?.marketCapChangePercentage24h}/>
      </Table.Td>

      <Table.Td>
        <Text fw={700}>
          {formatPrice(marketData?.price)}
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
          {coin?.circulatingSupplyPercentage?.toFixed(1) || '0.0'}%
        </Badge>
      </Table.Td>

      <Table.Td style={{minWidth: '150px'}}>
        {/*<Tooltip*/}
        {/*  multiline*/}
        {/*  w={220}*/}
        {/*  withArrow*/}
        {/*  label={*/}
        {/*    <Stack gap={6} p={4}>*/}
        {/*      <Text size="xs" fw={700} c="blue">{t.title}</Text>*/}
        {/*      <div>*/}
        {/*        <Text size="xs" fw={700}>{t.liqTitle}</Text>*/}
        {/*        <Text size="xs" c="dimmed">{t.liqDesc}</Text>*/}
        {/*      </div>*/}
        {/*      <div>*/}
        {/*        <Text size="xs" fw={700}>{t.volTitle}</Text>*/}
        {/*        <Text size="xs" c="dimmed">{t.volDesc(volValue.toFixed(1))}</Text>*/}
        {/*      </div>*/}
        {/*    </Stack>*/}
        {/*  }*/}
        {/*>*/}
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
        {/*</Tooltip>*/}
      </Table.Td>
    </Table.Tr>
  );
});

