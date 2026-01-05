import InwardOrdersTable from '@/features/orders/pages/inward-order/components/InwardOrder'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/inward-orders/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <InwardOrdersTable></InwardOrdersTable>
  </div>
}
