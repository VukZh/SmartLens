import { useEffect, useState } from "react";
import { ActionIcon, Group, NumberInput, Popover, Stack, Button } from "@mantine/core";
import { IconFilter } from "@tabler/icons-react";

interface Props {
  min: number|null;
  max: number|null;
  suffix?: string;
  onApply: (min: number|null, max: number|null) => void;
}

export function ColumnFilter({min, max, suffix, onApply}: Props) {

  const [opened, setOpened] = useState(false);
  const [minValue, setMinValue] = useState<number|string>(min ?? '');
  const [maxValue, setMaxValue] = useState<number|string>(max ?? '');

  useEffect(() => {
    if (opened) {
      setMinValue(min ?? '');
      setMaxValue(max ?? '');
    }
  }, [opened]);

  const isActive = min != null || max != null;
  const toNumber = (val: number|string) => val === '' ? null : Number(val);

  const handleApply = () => {
    onApply(toNumber(minValue), toNumber(maxValue));
    setOpened(false);
  };

  const handleCancel = () => {
    setMinValue('');
    setMaxValue('');
    setOpened(false);
    onApply(null, null);
  };

  return (
    <Popover opened={opened} onChange={setOpened} position='bottom' withArrow shadow='md' trapFocus>
      <Popover.Target>
        <ActionIcon variant={isActive ? 'filled' : 'outline'} color={isActive ? 'blue' : '#555'}
                    style={{marginLeft: '4px', flexShrink: 0}}
                    onClick={() => setOpened(prev => !prev)} size='sm'>
          <IconFilter size={12}/>
        </ActionIcon>
      </Popover.Target>
      <Popover.Dropdown>
        <Stack gap="xs" w={170}>
          <NumberInput size='xs' label='Min' value={minValue} onChange={setMinValue} suffix={suffix} hideControls
                       placeholder='-'/>
          <NumberInput size='xs' label='Max' value={maxValue} onChange={setMaxValue} suffix={suffix} hideControls
                       placeholder='-'/>
          <Group gap='xs' grow>
            <Button size='xs' variant='light' color='gray' onClick={handleCancel}>Reset</Button>
            <Button size='xs' variant='light' color='blue' onClick={handleApply}>Apply</Button>
          </Group>
        </Stack>
      </Popover.Dropdown>
    </Popover>
  )
}
