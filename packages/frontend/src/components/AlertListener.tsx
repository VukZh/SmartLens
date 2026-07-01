import { useAlertFiredSubscription } from "../generated/graphql.ts";
import { useEffect } from "react";
import { notifications } from "@mantine/notifications";
import { IconBellRinging } from "@tabler/icons-react";

export function AlertListener() {
  const {data} = useAlertFiredSubscription();

  useEffect(() => {
    const alert = data?.alertFired;
    if (!alert) {
      return
    }
    notifications.show({
      color: 'red',
      withBorder: true,
      icon: <IconBellRinging size={18} />,
      title: 'Price Alert',
      message: `${alert.symbol.toUpperCase()} ${alert.condition === 'ABOVE' ? '≥' : '≤'} ${alert.value} (now ${alert.price})`,
      autoClose: 30000,
      styles: {
        root: { backgroundColor: 'var(--mantine-color-orange-0)' },
        title: { color: 'var(--mantine-color-dark-8)' },
        description: { color: 'var(--mantine-color-dark-6)' },
        closeButton: { color: 'var(--mantine-color-dark-6)' },
      },
    })
  }, [data]);
  return null;
}
