import React from "react";
import { useNavigate } from "@tanstack/react-router";
import { Table } from "@/components/table/Table";
import { ColumnDef, FilterChip, FilterConfig } from "@/components/table/table.types";
import { inwardOrders } from "../utils/dummyData"; 


const columns: ColumnDef<InwardOrder>[] = [
  {
    key: "orderId",
    header: "Order ID",
    sortable: true,
    cellType: "text",
    cellClassName: "text-primary cursor-pointer",
  },
  {
    key: "inwardReceived",
    header: "Inward Received",
    sortable: true,
    cellType: "text",
  },
  {
    key: "noOfProducts",
    header: "No. of Product",
    sortable: true,
    cellType: "text",
  },
  {
    key: "collectFrom",
    header: "Collect From",
    sortable: true,
    cellType: "text",
  },
  {
    key: "status",
    header: "Status",
    cellType: "badge",
    sortable: true,
    badgeConfig: {
      colorMap: {
        "Pickup Assigned": "blue",
        "Order Received": "green",
        "At Warehouse": "teal",
        "Inspection Completed": "purple",
      },
    },
  },
];

const InwardOrdersTable: React.FC = () => {
  const navigate = useNavigate();

  const handleViewOrder = (order: InwardOrder) => {
    navigate({
      to: '/orders/inward-orders/details/$orderId',
      params: { orderId: order.orderId }
    });
  };
  const filters: FilterConfig[] = [
    {
      type: "dropdown",
      key: "city",
      label: "City",
      value: "City",
      icon: "Map",
      options: [
        { label: "All Cities", value: "" },
        { label: "Ahmedabad", value: "Ahmedabad" },
        { label: "Mumbai", value: "Mumbai" },
        { label: "Delhi", value: "Delhi" },
      ],
      onChange: (value) => console.log("City:", value),
    },
 
  ];


  const filterChips :FilterChip[]=[
   {
    key: "pickup-assigned",
    label: "Pickup Assigned",
    defaultActive: true,
    onChange: (isActive) => {
      console.log("On the Way filter:", isActive);
    }
  },
  {
    key: "order-received",
    label: "Order Received",
    defaultActive: false,
    activeColor: "green",
    onChange: (isActive) => {
      console.log("Ready to Pick filter:", isActive);
    }
  },
  {
    key: "at-warehouse",
    label: "At Warehouse",
    defaultActive: false,
    activeColor: "teal",
    onChange: (isActive) => {
      console.log("Delivered filter:", isActive);
    } ,


    
  } ,


  {

    key: "inspection-completed",
    label: "Inspection Completed",
    defaultActive: false,
    activeColor: "teal",
    onChange: (isActive) => {
      console.log("Delivered filter:", isActive);
    } ,

  }
  ]

  return (
    <Table
      columns={columns}
      data={inwardOrders}
      title="Inward Orders"
      searchable
      filters={filters}
      rowActions={[
        { 
          label: "View", 
          icon: "Eye", 
          onClick: (order) => handleViewOrder(order)
        },
      ]}
      filterChips={filterChips}
    />
  );
};

export default InwardOrdersTable;
