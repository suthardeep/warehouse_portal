import { Permission, RolePermission } from "@/features/sub-admins/roles/components/RolesPermissionMatrix";
export const assignedRolesData: RolePermission[] = [
  {
    module: 'Dashboard',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Inventory',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Orders',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Alerts',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Vendors',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Delivery Staff',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Payments & Transactions',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Shipments',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  {
    module: 'Sub-Admins',
    permissions: { view: false, add: false, edit: false, delete: false }
  },
  
];





export const availablePermissions: Permission[] = [
  { key: 'view', label: 'VIEW' },
  { key: 'add', label: 'ADD' },
  { key: 'edit', label: 'EDIT' },
  { key: 'delete', label: 'DELETE' },
];



export const allModules: string[] = [
  "Dashboard",
  "Inventory",
  "Orders",
  "Alerts",
  "Vendors",
  "Delivery Staff",
  "Payments & Transactions",
  "Shipments",
  "Sub-Admins",

];



export const createEmptyPermissions = (modules: string[]): RolePermission[] => {
  return modules.map(module => ({
    module,
    permissions: { view: false, add: false, edit: false, delete: false }
  }));
};


