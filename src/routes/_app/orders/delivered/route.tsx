import { createFileRoute } from '@tanstack/react-router'
import DeliveredOrders from '@/features/orders/delivered-order'

export const Route = createFileRoute('/_app/orders/delivered')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>



    <DeliveredOrders></DeliveredOrders>



  </div>
}
