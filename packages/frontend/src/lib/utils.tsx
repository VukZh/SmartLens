import { Text } from '@mantine/core';

export function formatNumber(num: number|null|undefined) {
  if (num === null || num === undefined) return '-';
  if (num === 0) return '$0';
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

export function ColorText({num}: {num: number|null|undefined}) {
  if (num === null || num === undefined) return <Text size='sm' c='dimmed'>-</Text>;

  const val = Number(num.toFixed(2));
  let color = 'dimmed'
  if (val > 0) color = 'green';
  else if (val < 0) color = 'red';

  return (
    <Text c={color} fw={500} size="sm">
      {val > 0 ? '+' : ''}{val.toFixed(2)}%
    </Text>
  )
}

export function getVolatility(high: number|null, low: number|null, price: number|null) {
  if (!high || !low || !price) return 0;
  return ((high - low) / price) * 100;
}

export function getLiquidityScore(liq: number) {
  return Math.min(liq * 1000, 100);
}

export function getVolatilityScore(volatility: number) {
  return Math.max(volatility * 5, 0);
}

export function getVolColor(score: number) {
  if (score < 30) return 'green';
  if (score < 70) return 'orange';
  return 'red';
}

export function getScoreColor(score: number) {
  if (score >= 70) return 'green';
  if (score >= 30) return 'orange';
  return 'red';
}

export function formatPrice(num: number|null|undefined) {
  if (num === null || num === undefined) return '-';
  if (num === 0) return '$0.00';
  const minFractionDigits = num < 1 ? (num < 0.0001 ? 8 : 4) : 2
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: minFractionDigits,
    maximumFractionDigits: minFractionDigits,
  }).format(num);
}

