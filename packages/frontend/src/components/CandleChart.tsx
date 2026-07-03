import {
  CoinKlinesQuery,
  GetAlertsQuery,
  useCoinKlinesQuery,
  useCreateAlertMutation,
  useGetAlertsQuery
} from '../generated/graphql';
import { memo, useEffect, useMemo, useRef, useState } from "react";
import {
  CandlestickSeries,
  createChart,
  CrosshairMode,
  IChartApi, IPriceLine,
  ISeriesApi,
  LineStyle,
  UTCTimestamp
} from "lightweight-charts";
import { ActionIcon, Button, Card, Center, Group, Loader, NumberInput, SegmentedControl, Text } from "@mantine/core";
import { notifications } from '@mantine/notifications';
import { IconMathEqualGreater, IconMathEqualLower, IconZoomReset } from "@tabler/icons-react";


interface Props {
  symbol: string
  name: string
  interval: string,
  height?: number|string
  coinId: string
}

export const CandleChart = memo(({coinId, symbol, name, interval, height = 300}: Props) => {

  const {data, error, loading} = useCoinKlinesQuery({variables: {symbol, interval}, pollInterval: 60000})
  const {data: alertsData} = useGetAlertsQuery({fetchPolicy: "cache-and-network"});

  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi|null>(null)
  const seriesRef = useRef<ISeriesApi<"Candlestick">|null>(null);
  const priceLinesRef = useRef<IPriceLine[]>([]);
  const fittedRef = useRef<boolean>(false);
  const lastIntervalRef = useRef(interval);

  const [alertPrice, setAlertPrice] = useState<number|string>('');
  const [condition, setCondition] = useState<"ABOVE"|"BELOW">('ABOVE');

  const [createAlert, {loading: creating}] = useCreateAlertMutation({
    refetchQueries: ['GetAlerts']
  });

  const candles: CoinKlinesQuery['coinKlines']|undefined = data?.coinKlines;

  const alerts: GetAlertsQuery['alerts'] = useMemo(() => {
    const allAlerts: GetAlertsQuery['alerts'] = alertsData?.alerts ?? [];
    return allAlerts.filter(alert => alert.active && alert.symbol === symbol);
  }, [alertsData, symbol])

  useEffect(() => {
    const lastPrice = candles?.at(-1)?.close;
    if (lastPrice) setAlertPrice(prev => prev === '' ? lastPrice : prev);
  }, [data]);

  useEffect(() => {

    if (!chartContainerRef.current) return;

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
      rightPriceScale: {borderColor: "rgba(255,255,255,0.1)"},
      autoSize: true,
      crosshair: {mode: CrosshairMode.Normal},
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: '#40C057',
      downColor: '#FA5252',
      borderVisible: false,
      wickUpColor: '#40C057',
      wickDownColor: '#FA5252',
    })

    chartRef.current = chart;
    seriesRef.current = series;

    chart.subscribeClick((param) => {
      if (!param.point) return;
      const price = series.coordinateToPrice(param.point.y);
      if (price) setAlertPrice(Number(Number(price).toPrecision(6)));
    });

    return () => {
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
      priceLinesRef.current = [];
      fittedRef.current = false;
    };

  }, []);

  useEffect(() => {

    const series = seriesRef.current;
    if (!series || !candles?.length) return;

    series.setData(candles.map(c => ({
      time: c.time as UTCTimestamp,
      open: c.open,
      close: c.close,
      high: c.high,
      low: c.low,
    })));

    if (!fittedRef.current || lastIntervalRef.current !== interval) {
      chartRef.current?.timeScale().fitContent();
      fittedRef.current = true;
      lastIntervalRef.current = interval;
    }

  }, [data, interval]);

  useEffect(() => {

    const series = seriesRef.current;
    if (!series) return;
    priceLinesRef.current.forEach(line => series.removePriceLine(line));
    priceLinesRef.current = alerts.map(alert => series.createPriceLine({
      price: alert.value,
      color: alert.condition === "ABOVE" ? "#40C057" : "#FA5252",
      title: alert.condition === "ABOVE" ? "▲" : "▼",
      lineWidth: 1,
      lineStyle: LineStyle.LargeDashed,
      axisLabelVisible: true
    }));

  }, [alerts]);

  const handleCreateAlert = async () => {
    const value = Number(alertPrice);
    if (isNaN(value) || !value) {
      notifications.show({
        message: 'Enter a valid price',
        color: 'red',
      });
      return;
    }
    try {
      await createAlert({
        variables: {
          coinId,
          value,
          condition,
        },
      });
      notifications.show({
        message: `Alert: ${symbol.toUpperCase()} ${condition === "ABOVE" ? "≥" : "≤"} ${value}`,
        color: 'green',
      });
    } catch (error: any) {
      notifications.show({
        message: error?.message ?? 'Failed to create alert',
        color: 'red',
      });
    }

  };

  const resetView = () => {
    const chart = chartRef.current;
    if (!chart) return;
    chart.timeScale().fitContent();
    chart.priceScale('right').applyOptions({ autoScale: true });
  };

  return <Card withBorder padding='sm' radius='md'>
    <Group justify='space-between' mb='xs'>
      <Text fw={600} size='sm'>{name}</Text>
      <Text size='xs' c='dimmed'>{symbol.toUpperCase()} · {interval}</Text>
    </Group>
    <div style={{position: 'relative', height: typeof height === 'number' ? `${height}px` : height}}>
      <div ref={chartContainerRef} style={{height: '100%'}}/>
      {loading && !candles?.length && <Center pos='absolute' inset={0}>
          <Loader size='sm'/>
      </Center>}
      {!loading && (error || !data?.coinKlines?.length) && (<Center pos='absolute' inset={0}>
        <Text size='sm' c='dimmed'>{
          error ? error.message : 'No data'
        }</Text>
      </Center>)}
    </div>

    <Group gap='xs' mt={0} align='flex-end' wrap='nowrap'>
      <NumberInput
        size='xs'
        value={alertPrice}
        onChange={setAlertPrice}
        placeholder='click chart or type'
        style={{flex: 1}}
        hideControls
      />
      <SegmentedControl
        size='xs'
        value={condition}
        onChange={c => setCondition(c as "ABOVE"|"BELOW")}
        data={[{label: (<div style={{color: 'lightgreen', marginTop: '2px'}}>
          <IconMathEqualGreater size={12} stroke={6}/>
          </div>), value: "ABOVE"}, {
          label: (<div style={{color: 'lightsalmon', marginTop: '2px'}}>
          <IconMathEqualLower size={12} stroke={6}/>
          </div>), value: "BELOW"
        }]}
      />
      <Button onClick={handleCreateAlert} loading={creating} size='xs'>Add Alert</Button>
      <ActionIcon variant='light' color='gray' size={30} title='Fit view'
                  onClick={resetView}>
        <IconZoomReset size={16}/>
      </ActionIcon>
    </Group>


  </Card>

})

CandleChart.displayName = "CandleChart";
