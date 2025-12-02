import InProgress from '@/features/orders/in-progress'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/in-progress')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>

    <InProgress></InProgress>
  </div>
}
