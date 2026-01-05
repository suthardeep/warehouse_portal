import { createFileRoute } from '@tanstack/react-router';
import { InitiateShipmentPage } from '../../../../../features/shipments/pages/InitiateShipmentPage';

export const Route = createFileRoute('/_app/orders/ready-to-ship/shipment/')({
  component: ShipmentPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      orderId: typeof search.orderId === 'string' ? search.orderId : undefined,
    };
  },
});

function ShipmentPage() {
  const { orderId } = Route.useSearch();
  
  return <InitiateShipmentPage orderId={orderId} />;
}