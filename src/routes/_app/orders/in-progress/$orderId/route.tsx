import { createFileRoute } from '@tanstack/react-router';
import { InProgressOrderDetails } from '@/features/orders/pages/in-progress/components/InProgressOrderDetails';

export const Route = createFileRoute('/_app/orders/in-progress/$orderId')({
  component: InProgressOrderDetailsPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      deliveryType: (search.deliveryType as 'custom' | 'regular') || 'regular',
    };
  },
});

function InProgressOrderDetailsPage() {
  const { orderId } = Route.useParams();
  const { deliveryType } = Route.useSearch();

  return (
    <div className="">
      <InProgressOrderDetails 
        orderId={orderId} 
        deliveryType={deliveryType}
      />
    </div>
  );
}