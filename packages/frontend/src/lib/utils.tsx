import { Text } from '@mantine/core';

export function formatNumber(num: number|null|undefined) {
  if (!num) return '$00';
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

export function ColorText({num}: {num: number|null|undefined}) {
  const cleanedNum = num || 0;
  const color = cleanedNum > 0 ? 'green' : 'red';
  return (
    <Text c={color} fw={500} size="sm">
      {cleanedNum > 0 ? '+' : ''}{cleanedNum.toFixed(2)}
    </Text>
  )
}

export function getLiquidityColor(num: number) {
  if (num < 0.01) return 'red';
  if (num < 0.03) return 'orange';
  if (num < 0.1) return 'blue';
  if (num < 0.3) return 'green';
  return 'cyan';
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

