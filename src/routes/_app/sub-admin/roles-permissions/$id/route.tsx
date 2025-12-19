import { RolesDetails } from "@/features/sub-admins/roles/pages/permission-details/PermissionDetails";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/sub-admin/roles-permissions/$id")({
     beforeLoad : ()=>({
      breadcrumb:{
        label:"Roles Details" ,
              hideFromBreadcrumb: true, 

      }

  })  ,
  component: RouteComponent,
  parseParams: (params) => ({
    ...params,
    mode: 'view' as const,
  }),
});

function RouteComponent() {
  return (
    <div>
      <RolesDetails />
    </div>
  );
}