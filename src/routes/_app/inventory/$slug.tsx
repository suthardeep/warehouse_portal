import ProductInventoryDetailPage from '@/features/inventory/pages/details/index'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/inventory/$slug')({
  component: ProductInventoryDetailPage,
})