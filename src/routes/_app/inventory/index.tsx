import { createFileRoute } from '@tanstack/react-router'
import Inventory from '@/features/inventory/index'

export const Route = createFileRoute('/_app/inventory/')({
  component: Inventory,
})