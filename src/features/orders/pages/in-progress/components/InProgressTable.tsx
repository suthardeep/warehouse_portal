import { Table } from "@/components/table/Table";
import { ColumnDef, FilterChip, FilterConfig } from "@/components/table/table.types";
import { useNavigate } from "@tanstack/react-router";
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
    align:"center" ,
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
  const navigate = useNavigate();

  const handleViewOrder = (order: InProgressOrder) => {
    console.log('Clicked view for order:', order);
    
    // Check if delivery type is custom
    const isCustomDelivery = order.deliveredBy.toLowerCase().includes('custom') || 
                            order.deliveredBy === 'Custom Delivery';
    
    console.log('Is custom delivery:', isCustomDelivery, 'DeliveredBy:', order.deliveredBy);
    
    // Navigate to in-progress order details page with delivery type
    navigate({
      to: '/orders/in-progress/$orderId',
      params: { orderId: order.orderId },
      search: { deliveryType: isCustomDelivery ? 'custom' : 'regular' }
    });
  };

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
      searchable
      filters={filters}
      filterChips={filterChips}
  
      rowActions={[
        { 
          label: "View", 
          icon: "Eye", 
          onClick: (order) => handleViewOrder(order)
        },
      ]}
    />
  );
};

export default InProgressTable;
