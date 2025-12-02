import React from "react";

import { Table } from "@/components/table/Table";
import { ColumnDef, FilterConfig } from "@/components/table/table.types";
import deliveredOrders from "../utils/dummyData"; 


const columns: ColumnDef<DeliveredOrder>[] = [
  {
    key: "orderId",
    header: "Order ID",
    sortable: true,
    cellType: "text",
    cellClassName: "text-primary",
  },
  {
    key: "deliveredDate",
    header: "Delivered Date",
    sortable: true,
    cellType: "text",
  },
  {
    key: "deliveredBy",
    header: "Delivered By (Courier)",
    sortable: true,
    cellType: "text",
  },
  {
    key: "delieveredStaff",
    header: "Delivered Staff",
    sortable: true,
    cellType: "text",
  },
  {
    key: "collectedCash",
    header: "Collected Cash",
    sortable: true,
    cellType: "text",
  },

];



const DeliveredOrdersTable = () => {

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
    {
      type: "date",
      key: "deliveredDate",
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
      data={deliveredOrders}
      title="Delivered Orders"
      searchable
      filters={filters}
      rowActions={[
        { label: "View", icon: "Eye", onClick: () => {} },
      ]}
      pagination={{ pageSize: 8 }}
    />
  );
};

export default DeliveredOrdersTable;
