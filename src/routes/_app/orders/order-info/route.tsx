import OrderDetailsPage from '@/features/orders/pages/order-info/components/OrderInfo'
import { OrderInfoCard } from '@/features/orders/pages/order-info/components/OrderInfoCard'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/order-info')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>


       <OrderDetailsPage></OrderDetailsPage>


  </div>
}
