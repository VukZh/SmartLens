import { CoinKlinesQuery, useCoinKlinesQuery } from '../generated/graphql';
import { memo, useEffect, useRef } from "react";
import { CandlestickSeries, createChart, UTCTimestamp } from "lightweight-charts";
import { Card, Center, Group, Loader, Text } from "@mantine/core";

interface Props {
  symbol: string
  name: string
  interval: string,
  height?: number | string
}

export const CandleChart  = memo(({symbol, name, interval, height = 300}: Props) => {

  const {data, error, loading} = useCoinKlinesQuery({variables: {symbol, interval}})

  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const candles: CoinKlinesQuery['coinKlines'] = data?.coinKlines;
    if (!chartContainerRef.current || !candles?.length) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: {
          color: 'transparent',
        },
        textColor: '#c1c2c5',
      },
      grid: {
        vertLines: {
          color: 'rgba(255,255,255,0.06)',
        },
        horzLines: {
          color: 'rgba(255,255,255,0.06)',
        },
      },
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderColor: 'rgba(255,255,255,0.1)',

      },
      rightPriceScale: { borderColor: "rgba(255,255,255,0.1)" },
      autoSize: true,
     });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: '#40C057',
      downColor: '#FA5252',
      borderVisible: false,
      wickUpColor: '#40C057',
      wickDownColor: '#FA5252',
    })

    series.setData(candles.map(c => ({
      time: c.time as UTCTimestamp,
      open: c.open,
      close: c.close,
      high: c.high,
      low: c.low,
    })));

    chart.timeScale().fitContent();

    return () => {
      chart.remove();
    };

  }, [data]);

  return <Card withBorder padding='sm' radius='md'>
    <Group justify='space-between' mb='xs'>
      <Text fw={600} size='sm'>{name}</Text>
      <Text size='xs' c='dimmed'>{symbol.toUpperCase()} · {interval}</Text>
    </Group>
    <div style={{position: 'relative', height: typeof height === 'number' ? `${height}px` : height}}>
      <div ref={chartContainerRef} style={{height: '100%'}} />
      {loading && <Center pos='absolute' inset={0}>
        <Loader size='sm' />
      </Center>}
      {!loading && (error || !data?.coinKlines?.length) && (<Center pos='absolute' inset={0}>
        <Text size='sm' c='dimmed'>{
          error ? error.message : 'No data'
        }</Text>
      </Center>)}
    </div>

  </Card>

})

CandleChart.displayName = "CandleChart";
