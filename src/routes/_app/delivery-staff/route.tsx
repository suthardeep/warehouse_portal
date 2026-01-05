import { createFileRoute, Outlet } from '@tanstack/react-router';
import DeliveryStaffTable from '@/features/delivery-staff/components/DeliveryStaffTable';

export const Route = createFileRoute('/_app/delivery-staff')({
  component: DeliveryStaffPage,
});

function DeliveryStaffPage() {
  return (

    <Outlet></Outlet>
 
  );
}