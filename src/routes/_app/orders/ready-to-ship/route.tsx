import { createFileRoute } from '@tanstack/react-router'
import ReadyToShip from '@/features/orders/pages/ready-to-ship'

export const Route = createFileRoute('/_app/orders/ready-to-ship')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>


    <ReadyToShip></ReadyToShip>


  </div>
}
