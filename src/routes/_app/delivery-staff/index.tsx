import DeliveryStaffTable from '@/features/delivery-staff'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/delivery-staff/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <div className="">
      <DeliveryStaffTable />
    </div>
  )

}
