import { createFileRoute } from '@tanstack/react-router'
import NewOrdersPage from '@/features/orders/pages/new-orders'

export const Route = createFileRoute('/_app/orders/new-orders')({
  component: NewOrdersPage,
  beforeLoad: () => ({
    breadcrumb: {
      label: "New Orders"
    }
  }),
})