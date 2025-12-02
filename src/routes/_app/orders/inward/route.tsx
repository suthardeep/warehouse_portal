import InwardOrder from '@/features/orders/inward-order'
import { createFileRoute } from '@tanstack/react-router'


export const Route = createFileRoute('/_app/orders/inward')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>

    <InwardOrder></InwardOrder>
  </div>
}
