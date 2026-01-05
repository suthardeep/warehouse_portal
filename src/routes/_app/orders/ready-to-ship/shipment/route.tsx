import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_app/orders/ready-to-ship/shipment')({
  component: ShipmentLayout,
});

function ShipmentLayout() {
  return <Outlet />; 
}