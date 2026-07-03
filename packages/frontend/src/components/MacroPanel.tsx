import { GetMacroQuery, useGetMacroQuery } from '../generated/graphql';
import { Accordion, Badge, Center, Divider, Group, Loader, Paper, RingProgress, Stack, Text, Alert, Box } from "@mantine/core";
import { IconCalendar, IconChartBar, IconAlertCircle } from "@tabler/icons-react";
import { useState } from "react";
import { useClickOutside } from "@mantine/hooks";

const getFGColorAndStatus = (num: number) => {
  if (num < 25) return { status: "Extreme Fear", color: "red" };
  if (num < 45) return { status: "Fear", color: "orange" };
  if (num < 55) return { status: "Neutral", color: "yellow" };
  if (num < 75) return { status: "Greed", color: "blue" };
  return { status: "Extreme Greed", color: "green" };
};

export function MacroPanel() {

  const [val, setVal] = useState<string | null>(null);
  const ref = useClickOutside(() => { setVal(null) })

  const { data, loading, error } = useGetMacroQuery({
    pollInterval: 600000,
  });

  if (error) {
    return (
      <Alert icon={<IconAlertCircle size={16} />} title="Macro Data Error" color="red" mb="md">
        {error.message}
      </Alert>
    );
  }

  const macro = data?.getGlobalMacro;
  const calendar: GetMacroQuery['getEconomicCalendar'] = data?.getEconomicCalendar;

  return (
    <Box ref={ref} style={{position: 'relative', zIndex: 10}}>
      <Accordion variant="filled" mb="md" value={val} onChange={setVal}>
        <Accordion.Item value="macro-details" style={{ border: '1px solid #373A40' }}>
          <Accordion.Control icon={<IconChartBar size={20} color="cyan" />}>
            <Group justify="space-between" pr="md">
              <Text fw={700} size="sm">Market Insights & Macro</Text>
              {!loading && macro && (
                <Group gap="xl">
                  <Text size="xs" c="dimmed">
                    Fear & Greed: <Text span fw={700} c={getFGColorAndStatus(macro.fearAndGreedIndex || 0).color}>{macro.fearAndGreedIndex}</Text>
                  </Text>
                  <Text size="xs" c="dimmed">
                    S&P 500: <Text span fw={700}>{macro.sp500?.toLocaleString()}</Text>
                  </Text>
                </Group>
              )}
              {loading && <Loader size="xs" variant="dots" />}
            </Group>
          </Accordion.Control>

          <Accordion.Panel bg='dark.6' style={{position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100, borderRadius: '8px'}}>
            {loading ? (
              <Center p="xl"><Loader variant="dots" /></Center>
            ) : (
              <Paper p="sm">
                <Group align='start' justify='space-between'>
                  <Group>
                    <RingProgress
                      size={80}
                      roundCaps
                      thickness={8}
                      sections={[{ value: macro?.fearAndGreedIndex || 0, color: getFGColorAndStatus(macro?.fearAndGreedIndex || 0).color }]}
                      label={<Center><Text fw={700} size="xl">{macro?.fearAndGreedIndex}</Text></Center>}
                    />
                    <Stack gap={0}>
                      <Text fw={700} size="xs" c='dimmed' tt='uppercase'>Fear & Greed</Text>
                      <Text fw={700} size="sm">{getFGColorAndStatus(macro?.fearAndGreedIndex || 0).status}</Text>
                    </Stack>
                  </Group>

                  <Divider orientation="vertical" />

                  <Stack gap={4} style={{ flex: 1, maxWidth: 350 }}>
                    <Text fw={700} size="xs" c='dimmed' tt='uppercase' mb={4}>Market Indices</Text>
                    <Group grow align="start">
                      <Stack gap={4}>
                        <IndexRow label="S&P 500" value={macro?.sp500} />
                        <IndexRow label="NASDAQ" value={macro?.nasdaq} />
                        <IndexRow label="RUSSELL" value={macro?.russell} />
                      </Stack>
                      <Stack gap={4}>
                        <IndexRow label="DXY" value={macro?.dxy} precision={2} />
                        <IndexRow label="GOLD" value={macro?.gold} prefix="$" />
                        <IndexRow label="OIL" value={macro?.oil} prefix="$" precision={2} />
                      </Stack>
                    </Group>
                  </Stack>

                  <Divider orientation="vertical" />

                  <Stack gap={4} style={{ flex: 1.5 }}>
                    <Group gap='xs' mb={4}>
                      <IconCalendar size={16} />
                      <Text size='xs' c='dimmed' tt='uppercase'>Economic Calendar (USD)</Text>
                    </Group>
                    <div style={{ maxHeight: '160px', overflowY: 'auto', paddingRight: '10px' }}>
                      {calendar && calendar.length > 0 ? calendar.slice(0, 15).map((event) => (
                        <Group key={event.id} justify='space-between' wrap='nowrap' mb={4}>
                          <Group gap='xs'>
                            <Badge color={event.impact === 'High' ? 'red' : 'orange'} variant='dot' size='sm'>
                              {new Date(event.date as string).toLocaleTimeString(undefined, { day: 'numeric', month: 'short' })}
                            </Badge>
                            <Text size='xs' truncate style={{ maxWidth: 180 }}>{event.title}</Text>
                          </Group>
                          <Text size='xs' fw={700} c="dimmed">{event.forecast || event.previous || '-'}</Text>
                        </Group>
                      )) : <Text size="xs" c="dimmed">No upcoming events</Text>}
                    </div>
                  </Stack>
                </Group>
              </Paper>
            )}
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </Box>


  );
}

function IndexRow({ label, value, prefix = "", precision = 0 }: any) {
  return (
    <Group justify='space-between' gap="xs">
      <Text size="xs" style={{ whiteSpace: 'nowrap' }}>{label}:</Text>
      <Text size="xs" fw={700}>
        {value ? `${prefix}${precision > 0 ? value.toFixed(precision) : value.toLocaleString()}` : '—'}
      </Text>
    </Group>
  );
}
