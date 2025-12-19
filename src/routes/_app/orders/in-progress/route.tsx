import InProgress from '@/features/orders/pages/in-progress/index'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/in-progress')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>

    <InProgress></InProgress>
  </div>
}
