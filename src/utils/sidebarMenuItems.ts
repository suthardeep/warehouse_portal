import { MenuItem } from "@/components/base/Sidebar";

export const sidebarMenuItems: MenuItem[] = [
  {
    label: "Dashboard",
    icon: "Home",
    path: "/dashboard",
  },
  {
    label: "Inventory",
    icon: "ClipboardList",
    path: "/inventory",
  },
  {
    label: "Orders",
    icon: "Package",
    subItems: [
      { label: "New Orders", path: "/orders/new-orders" },
      { label: "Ready to Ship Orders", path: "/orders/ready-to-ship" },
      { label: "In-Progress Orders", path: "/orders/in-progress" },
      { label: "Delivered Orders", path: "/orders/delivered" },
      { label: "Inward Orders", path: "/orders/inward-orders" },
      { label: "Custom Delivery", path: "/orders/custom-delivery" },
    ],
  },
  {
    label: "Alerts",
    icon: "Bell",
    path: "/alerts",
  },
  {
    label: "Vendors",
    icon: "Users",
    path: "/vendors",
  },
  {
    label: "Delivery Staff",
    icon: "Truck",
    path: "/delivery-staff",
  },
  {
    label: "Payments & Transactions",
    icon: "Wallet",
    path: "/payments",
  },
  {
    label: "Shipments",
    icon: "ShoppingCart",
    path: "/shipments",
  },
  {
    label: "Sub-Admins",
    icon: "UserCog",
    subItems: [
      { label: "Sub-Admins List", path: "/sub-admin" },
      { label: "Roles & Permissions", path: "/sub-admin/roles-permissions" },
    ],
  },
];