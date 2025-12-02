import React from "react";

import { Table } from "@/components/table/Table";
import { ColumnDef, FilterConfig } from "@/components/table/table.types";
import readyToShipOrders from "../utils/dummyData";

interface ReadyToShipOrder {
  sku: string;
  customerName: string;
  receivedDate: string;
  paymentType: string;
  location: string;
  amount: string;
}

const columns: ColumnDef<ReadyToShipOrder>[] = [
  {
    key: "sku",
    header: "SKU",
    sortable: true,
    cellType: "text",
    cellClassName: "text-primary",
  },
  {
    key: "customerName",
    header: "Customer Name",
    sortable: true,
    cellType: "text",
  },
  {
    key: "receivedDate",
    header: "Received Date",
    sortable: true,
    cellType: "text",
  },
  {
    key: "paymentType",
    header: "Payment Type",
    sortable: true,
    cellType: "badge", 
    badgeConfig:{
      colorMap:{
        'COD':'blue' ,
        'Pre-Paid':'green'
      }
    }
  },
  {
    key: "location",
    header: "Location",
    cellType: "text",
  },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    cellType: "text",
  },
];

const ReadyToShipTable = () => {

  const filters: FilterConfig[] = [
    {
      type: "dropdown",
      key: "city",
      label: "City",
      value: "City",
      icon: "Map",
      options: [
        { label: "All Categories", value: "" },
        { label: "Electronics", value: "Electronics" },
        { label: "Home Decor", value: "Home Decor" },
        { label: "Accessories", value: "Accessories" },
      ],
      onChange: (value) => console.log("Category:", value),
    },
    {
      type: "date",
      key: "receivedDate",
      label: "Date",
      value: null,
      icon: "Calendar",
      minDate: new Date("2020-01-01"),
      maxDate: new Date(),
      onChange: (value) => console.log("Date:", value),
    },
  ];

  return (
    <Table
      columns={columns}
      data={readyToShipOrders}
      title="Ready to Ship Orders"
      searchable
      filters={filters}
      rowActions={[
        { label: "View", icon: "Eye", onClick: () => {} },
      ]}
      pagination={{ pageSize: 8 }}


    />
  );
};

export default ReadyToShipTable;
