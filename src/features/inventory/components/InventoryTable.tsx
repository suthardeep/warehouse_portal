import { Table } from "@/components/table/Table";
import { ColumnDef, FilterChip, FilterConfig } from "@/components/table/table.types";
import { useState } from "react";
import { inventoryData } from "../utils/dummyData";

const InventoryTable: React.FC = () => {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());



  const columns: ColumnDef<InventoryItem>[] = [
  {
    key: "sku",
    header: "SKU",
    cellType: "custom",
    cellClassName: "text-primary",
    render: (row) => (
      <button
        className="text-primary hover:underline"
        onClick={(e) => {
          e.stopPropagation();
          console.log("SKU clicked:", row.sku); 
        }}
      >
        {row.sku}
      </button>
    ),
  },
  {
    key: "product",
    header: "PRODUCT",
    cellType: "custom",
    render: (row) => (
      <div className="flex items-center gap-3">
        <img
          src={row.imageUrl}
          className="w-10 h-10 rounded-md object-cover"
          alt={row.productName}
        />
        <div>
          <div className="font-light">{row.productName}</div>
          <div className="text-xs text-body-content">{row.brand}</div>
        </div>
      </div>
    ),
  },
  {
    key: "category",
    header: "CATEGORY",
    cellType: "text",
  },
  {
    key: "expiryDate",
    header: "EXPIRY DATE",
    sortable: true,
    cellType: "text",
  },
  {
    key: "qty",
    header: "QTY",
    cellType: "text",
    align: "right",
  },
  {
    key: "vendor",
    header: "VENDOR",
    cellType: "text",
  },
  {
    key: "location",
    header: "LOCATION",
    cellType: "text",
  },
  ];

  const filters: FilterConfig[] = [
  
    {
      type: "dropdown",
      key: "vendor",
      label: "Select Vendor",
      value: null,
      options: [
        { label: "All Categories", value: "" },
        { label: "Electronics", value: "Electronics" },
        { label: "Home Decor", value: "Home Decor" },
        { label: "Shoes", value: "Shoes" },
        { label: "Accessories", value: "Accessories" },
      ],
      onChange: (value) => console.log("Category:", value),
    },

       {
      type: "dropdown",
      key: "category",
      label: "Select Category",
      value: "",
      options: [
        { label: "All Categories", value: "" },
        { label: "Electronics", value: "Electronics" },
        { label: "Home Decor", value: "Home Decor" },
        { label: "Shoes", value: "Shoes" },
        { label: "Accessories", value: "Accessories" },
      ],
      onChange: (value) => console.log("Category:", value),
    },
  ];



  return (
    <Table<InventoryItem>
      title="Inventory"
      data={inventoryData}
      columns={columns}
      searchable
      filters={filters}
      selectable
      rowKey="id"
      selectedRows={selectedRows}
      onSelectionChange={(set) =>
        setSelectedRows(new Set(set as Set<string>))
      }
      hoverable
      pagination={{ pageSize: 8 }}
      rowActions={[
        {
          label: "View",
          icon: "Eye",
          onClick: (row) => console.log("View row:", row),
        },
      ]}
    />
  );
};

export default InventoryTable;
