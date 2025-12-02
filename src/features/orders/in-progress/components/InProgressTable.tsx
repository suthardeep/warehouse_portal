import { Table } from "@/components/table/Table";
import { ColumnDef, FilterChip, FilterConfig } from "@/components/table/table.types";
import inProgressOrders from "../utils/dummyData"; 


const columns: ColumnDef<InProgressOrder>[] = [
  {
    key: "orderId",
    header: "Order ID",
    sortable: true,
    cellType: "text",
    cellClassName: "text-primary",
  },
  {
    key: "custorName",
    header: "Customer Name",
    sortable: true,
    cellType: "text",
  },
  {
    key: "orderReceived",
    header: "Order Received",
    sortable: true,
    cellType: "text",
  },
  {
    key: "lastUpdate",
    header: "Last Updated",
    sortable: true,
    cellType: "text",
  },
  {
    key: "deliveredBy",
    header: "Delivered By",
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
        "Processing": "blue",
        "Packing": "orange",
        "QC Check": "purple",
        "Label Generated": "cyan",
        "Awaiting Pickup": "yellow",
        "Pickup Scheduled": "green",
        "Ready for Dispatch": "teal",
      }
    }
  },
];



const InProgressTable = () => {

  const filters: FilterConfig[] = [
    {
      type: "dropdown",
      key: "deliveredBy",
      label: "Delivered By",
      value: null,
      options: [
        { label: "All Categories", value: "" },
        { label: "Electronics", value: "Electronics" },
        { label: "Home Decor", value: "Home Decor" },
        { label: "Accessories", value: "Accessories" },
      ],
      onChange: (value) => console.log("Category:", value),
    },
   
  ];


  const filterChips: FilterChip[] = [
  {
    key: "on-the-way",
    label: "On the Way",
    defaultActive: true,
    activeColor: "blue",
    onChange: (isActive) => {
      console.log("On the Way filter:", isActive);
    }
  },
  {
    key: "ready-to-pick",
    label: "Ready to Pick",
    defaultActive: false,
    activeColor: "green",
    onChange: (isActive) => {
      console.log("Ready to Pick filter:", isActive);
    }
  },
  {
    key: "delivered",
    label: "Delivered",
    defaultActive: false,
    activeColor: "teal",
    onChange: (isActive) => {
      console.log("Delivered filter:", isActive);
    }
  }
];


  return (
    <Table
      columns={columns}
      data={inProgressOrders}
      title="In-Progress Orders"
      searchable
      filters={filters}
      filterChips={filterChips}
  
      rowActions={[
        { label: "View", icon: "Eye", onClick: () => {} },
      ]}
      pagination={{ pageSize: 8 }}
    />
  );
};

export default InProgressTable;
