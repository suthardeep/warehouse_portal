import { createFileRoute } from '@tanstack/react-router';
import { CustomDeliveryOrderDetails } from '@/features/orders/pages/ready-to-ship/components/CustomDeliveryOrderDetails';

export const Route = createFileRoute('/_app/orders/ready-to-ship/custom-delivery')({
  component: CustomDeliveryPage,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      orderId: (search.orderId as string) || '123456',
      deliveryType: (search.deliveryType as 'custom' | 'regular') || 'custom',
    };
  },
});

function CustomDeliveryPage() {
  const { orderId, deliveryType } = Route.useSearch();

  return (
    <div className="p-6">
      <CustomDeliveryOrderDetails 
        orderId={orderId} 
        deliveryType={deliveryType}
      />
    </div>
  );
}