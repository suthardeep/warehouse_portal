import { createFileRoute } from '@tanstack/react-router'
import { DepositCashPage } from '@/features/payments'

export const Route = createFileRoute('/_app/payments/deposit-cash')({
  component: DepositCashPage,
})



