import { CreateDeliveryStaffPage } from '@/features/delivery-staff'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/delivery-staff/create/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CreateDeliveryStaffPage/>
}
