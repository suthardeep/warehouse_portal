import InProgressTable from '@/features/orders/pages/in-progress/components/InProgressTable'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/in-progress/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>
    <InProgressTable></InProgressTable>
  </div>
}
