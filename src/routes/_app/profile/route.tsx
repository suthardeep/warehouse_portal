import ProfilePage from '@/features/profile/components/ProfilePage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/profile')({
  component: RouteComponent,
})

function RouteComponent() {
  return (<div className=''>

    <ProfilePage></ProfilePage>
    
  </div>)
}
