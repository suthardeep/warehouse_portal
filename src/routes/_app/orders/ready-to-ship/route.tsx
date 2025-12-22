import { createFileRoute } from '@tanstack/react-router';
import ComingSoon from '@/components/empty-states/ComingSoon';

export const Route = createFileRoute('/_app/orders/ready-to-ship')({
  component: () => <ComingSoon />,
});