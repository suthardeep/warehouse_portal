import { createFileRoute } from '@tanstack/react-router';
import { CustomDeliveryInProgressDetails } from '@/features/orders/pages/in-progress/components/CustomDeliveryInProgressDetails';

export const Route = createFileRoute('/_app/orders/in-progress/custom-delivery')({
  component: CustomDeliveryInProgressPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      orderId: (search.orderId as string) || '123456',
      deliveryType: (search.deliveryType as 'custom' | 'regular') || 'custom',
    };
  },
});

function CustomDeliveryInProgressPage() {
  const { orderId, deliveryType } = Route.useSearch();

  return (
    <div className="p-6">
      <CustomDeliveryInProgressDetails 
        orderId={orderId} 
        deliveryType={deliveryType}
      />
    </div>
  );
}