// import OrderDetails from '@/features/orders/pages/new-orders/components/OrderDetails'
import OrderDetails from '@/features/orders/pages/order-info/components/OrderInfo'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/order-info/$orderId')({
  component: OrderDetailsPage,
  beforeLoad: () => ({
    breadcrumb: {
      label: "Order Details"
    }
  }),
})

function OrderDetailsPage() {
  const { orderId } = Route.useParams()
  
  return < OrderDetails/>
}