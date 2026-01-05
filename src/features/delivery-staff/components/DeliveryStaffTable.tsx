import React, { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Table } from "@/components/table/Table";
import { ColumnDef, FilterChip, FilterConfig } from "@/components/table/table.types";
import deliveryStaffData from "../utils/dummyData";

const columns: ColumnDef<DeliveryStaff>[] = [
  {
    key: "name",
    header: "Name",
    sortable: true,
    cellType: "text",
    cellClassName: "font-normal text-base-content",
  },
  {
    key: "contact",
    header: "Contact",
    sortable: true,
    cellType: "text",
  },
  {
    key: "cashInHand",
    header: "Cash in Hand",
    sortable: true,
    cellType: "custom",
    align: "center",
    render: (row) => (
      <p className="font-normal text-base-content">
        ₹{row.cashInHand.toLocaleString('en-IN')}
      </p>
    )
  },
  {
    key: "deliveries",
    header: "Deliveries",
    sortable: true,
    cellType: "text",
    align: "center",
  },
  {
    key: "since",
    header: "Since",
    sortable: true,
    cellType: "text",
    align: "center",
  },
  {
    key: "status",
    header: "Status",
    cellType: "badge",
    sortable: true,
    align: "center",
    badgeConfig: {
      colorMap: {
        "Active": "green",
        "Inactive": "red",
      }
    }
  },
];

const DeliveryStaffTable: React.FC = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const handleViewStaff = (staff: DeliveryStaff) => {
    navigate({ to: `/delivery-staff/${staff.id}` });
  };

  const handleEditStaff = (staff: DeliveryStaff) => {
    console.log('Edit staff:', staff.id);
    // TODO: Navigate to edit staff page
  };

  const handleDeleteStaff = (staff: DeliveryStaff) => {
    console.log('Delete staff:', staff.id);
    // TODO: Show delete confirmation modal
  };

  const handleCreateNew = () => {
    navigate({ to: '/delivery-staff/create' });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const filters: FilterConfig[] = [
    {
      type: "dropdown",
      key: "status",
      label: "Status",
      value: null,
      options: [
        { label: "All Status", value: "" },
        { label: "Active", value: "Active" },
        { label: "Inactive", value: "Inactive" },
      ],
      onChange: (value) => console.log("Status:", value),
    },
  ];
  const filterChips: FilterChip[] = [];

  const paginationMeta = {
    currentPage,
    pageSize,
    totalItems: deliveryStaffData.length,
    totalPages: Math.ceil(deliveryStaffData.length / pageSize),
    totalRows: deliveryStaffData.length,
    hasPrevPage: currentPage > 1,
    hasNextPage: currentPage < Math.ceil(deliveryStaffData.length / pageSize),
    currentRows: Math.min(pageSize, deliveryStaffData.length - (currentPage - 1) * pageSize),
  };

  return (
    <Table
      columns={columns}
      data={deliveryStaffData}
      searchable
      filters={filters}
      filterChips={filterChips}
      pagination={{
        meta: paginationMeta,
        onPageChange: handlePageChange,
        showTotal: true,
      }}
      actions={[
        {
          label: "Create New",
          icon: "Plus",
          variant: "filled",
          color: "primary",
          onClick: handleCreateNew
        }
      ]}
      rowActions={[
        { 
          label: "View", 
          icon: "Eye", 
          onClick: (staff) => handleViewStaff(staff)
        },
        { 
          label: "Edit", 
          icon: "Edit", 
          onClick: (staff) => handleEditStaff(staff)
        },
        { 
          label: "Delete", 
          icon: "Trash2", 
          onClick: (staff) => handleDeleteStaff(staff),
        },
      ]}
    />
  );
};

export default DeliveryStaffTable;