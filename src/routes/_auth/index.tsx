import { createFileRoute, redirect } from '@tanstack/react-router'
import { ROUTES } from '@/constants/routes'

export const Route = createFileRoute('/_auth/')({
  beforeLoad: () => {
    throw redirect({
      to: ROUTES.LOGIN,
    })
  },
})