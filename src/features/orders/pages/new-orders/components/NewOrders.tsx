import { Table } from "@/components/table/Table";
import { ColumnDef, FilterConfig } from "@/components/table/table.types";
import newOrdersData from '../utils/dummyData'
import { useNavigate } from "@tanstack/react-router"

interface NewOrdersData {
  sku: string;
  customerName: string;
  noOfProducts: number;
  receivedData: string;
  location: string;
}

const columns: ColumnDef<NewOrdersData>[] = [
  {
    key: "sku",
    header: "SKU",
    sortable: true,
    cellType: "text",
    cellClassName: 'text-primary'
  },
  {
    key: "customerName",
    header: "Customer Name",
    sortable: true,
    cellType: "text",
  },
  {
    key: "noOfProducts",
    header: "No. of Products",
    sortable: true,
    cellType: "text",
  },
  {
    key: "receivedData",
    header: "Received Date",
    sortable: true,
    cellType: "text",
  },
  {
    key: "location",
    header: "Location",
    cellType: "text",
  },
];

const NewOrders = () => {
  const navigate = useNavigate()
  
  const filters: FilterConfig[] = [
  
    
    {
      type: 'dropdown',
      key: "city",
      label: "City",
      value: 'City',
      options: [
        { label: "All Categories", value: "" },
        { label: "Electronics", value: "Electronics" },
        { label: "Home Decor", value: "Home Decor" },
        { label: "Accessories", value: "Accessories" },
      ],
      onChange: (value) => console.log('Category:', value)
    },
    
    {
      type: 'date',
      key: "receivedDate",
      label: "Date",
      value: null,
      icon: 'Calendar',
      minDate: new Date('2020-01-01'),
      maxDate: new Date(),
      onChange: (value) => console.log('Date:', value)
    },
    
  
   
  ];

  return (
    <Table 
      columns={columns} 
      data={newOrdersData}
      searchable
      filters={filters} // ✨ Now supports all filter types!
      rowActions={[
        { 
          label: "View", 
          icon: "Eye", 
          onClick: (row) => {
            navigate({ 
              to: '/orders/order-info/$orderId', 
              params: { orderId: row.sku } 
            })
          } 
        },
      ]}
    />
  );
};



export default NewOrders


