import { createFileRoute } from '@tanstack/react-router';
import StaffDetailsPage from '@/features/delivery-staff/pages/StaffDetailsPage';

export const Route = createFileRoute('/_app/delivery-staff/$staffId')({
  component: StaffDetailsPage,
  beforeLoad: () => ({
    breadcrumb: {
      label: "Staff Details",
    },
  }),
});