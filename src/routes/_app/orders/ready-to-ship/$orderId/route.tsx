import ReadyToShipOrderDetails from '@/features/orders/pages/ready-to-ship/components/ReadyToShipOrderDetails'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/ready-to-ship/$orderId')({
  component: ReadyToShipOrderDetailsPage,
  beforeLoad: () => ({
    breadcrumb: {
      label: "Ready to Ship Order Details"
    }
  }),
})

function ReadyToShipOrderDetailsPage() {
  const { orderId } = Route.useParams()
  
  return(

  
  <ReadyToShipOrderDetails orderId={orderId} />

  )
}