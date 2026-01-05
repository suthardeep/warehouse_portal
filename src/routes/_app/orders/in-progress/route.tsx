import { createFileRoute, Outlet } from '@tanstack/react-router';
import ComingSoon from '@/components/empty-states/ComingSoon';
import InProgress from '@/features/orders/pages/in-progress';
import InProgressTable from '@/features/orders/pages/in-progress/components/InProgressTable';

export const Route = createFileRoute('/_app/orders/in-progress')({
  component: () => <Outlet />,
});