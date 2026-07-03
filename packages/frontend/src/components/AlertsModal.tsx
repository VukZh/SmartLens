import { GetAlertsQuery, useDeleteAlertMutation, useGetAlertsQuery } from "../generated/graphql.ts";
import { ActionIcon, Badge, Center, Loader, Modal, Table, Text } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";

interface Props {
  opened: boolean;
  onClose: () => void;
}

export function AlertsModal({opened, onClose}: Props) {

  const {data, loading} = useGetAlertsQuery({
    skip: !opened,
    fetchPolicy: "cache-and-network",
  });

  const [deleteAlert] = useDeleteAlertMutation({
    refetchQueries: ["GetAlerts"],
  });

  const alerts: GetAlertsQuery["alerts"] = data?.alerts ?? [];

  return (
    <Modal opened={opened} onClose={onClose} title="Price alerts" centered size="lg">
      {
        loading && !alerts.length && (
          <Center h={120}>
            <Loader size="sm"/>
          </Center>)
      }
      {
        !loading && !alerts.length && (
          <Center h={120}>
            <Text c='dimmed' size='sm'>No alerts yet. Create one from a coin chart.</Text>
          </Center>)
      }
      {
        alerts.length > 0 && (
          <Table verticalSpacing='sm'>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Coin</Table.Th>
                <Table.Th>Condition</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th/>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {
                alerts.map((alert) => (
                  <Table.Tr key={alert.id}>
                    <Table.Td>{alert.symbol.toUpperCase()}</Table.Td>
                    <Table.Td>
                      <Badge color={alert.condition === 'ABOVE' ? 'teal' : 'red'} variant='light'>
                        {alert.condition === 'ABOVE' ? '≥' : '≤'} {alert.condition}
                      </Badge>
                    </Table.Td>
                    <Table.Td>{alert.value.toLocaleString()}</Table.Td>
                    <Table.Td>
                      <Badge color={alert.active ? 'blue' : 'gray'} variant='light'>
                        {alert.active ? 'Active' : 'Triggered'}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <ActionIcon color='red' variant='subtle' onClick={() => deleteAlert({variables: {id: alert.id}})}>
                        <IconTrash size={16}/>
                      </ActionIcon>
                    </Table.Td>
                  </Table.Tr>
                ))
              }
            </Table.Tbody>
          </Table>
        )
      }
    </Modal>
  );

}
