import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_app/orders/ready-to-ship')({
  component: ReadyToShipLayout,
});

function ReadyToShipLayout() {
  return <Outlet />; 
}