import ReadyToShip from '@/features/orders/pages/ready-to-ship'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/orders/ready-to-ship/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='h-screen'> 
    <ReadyToShip></ReadyToShip>
  </div>
}
 