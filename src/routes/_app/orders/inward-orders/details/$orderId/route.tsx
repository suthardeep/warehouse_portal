import InwardOrderDetails from '@/features/orders/pages/inward/components/InwardOrderDetails'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_app/orders/inward-orders/details/$orderId',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <InwardOrderDetails orderId='sdf'></InwardOrderDetails>
  )
}
