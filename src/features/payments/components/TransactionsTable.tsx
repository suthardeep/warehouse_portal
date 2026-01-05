import React, { useState } from 'react';
import { Table } from '@/components/table/Table';
import { ColumnDef } from '@/components/table/table.types';
import { Transaction } from '../types/payment';
import { dummyTransactions } from '../utils/dummyData';

const TransactionsTable: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowAction = (transaction: Transaction, action: string) => {
    console.log(`${action} transaction:`, transaction.id);
  };

  const columns: ColumnDef<Transaction>[] = [
    {
      key: "transactionType",
      header: "TRANSACTION TYPE",
      cellType: "custom",
      render: (row) => (
        <span className={`font-medium ${
          row.transactionType === 'Debit' ? 'text-red-600' : 'text-green-600'
        }`}>
          {row.transactionType}
        </span>
      )
    },
    {
      key: "details",
      header: "DETAILS",
      cellType: "text",
    },
    {
      key: "dateTime",
      header: "DATE & TIME",
      cellType: "text",
      sortable: true,
    },
    {
      key: "amount",
      header: "AMOUNT",
      cellType: "custom",
      align: "center",
      sortable: true,
      render: (row) => (
        <span className="font-medium">
          {row.amount > 0 ? `₹ ${row.amount.toLocaleString('en-IN')}` : '-'}
        </span>
      )
    },
    {
      key: "status",
      header: "STATUS",
      cellType: "badge",
      align: "center",
      badgeConfig: {
        colorMap: {
          "In-approval": "blue",
          "Successful": "green",
          "Delivered": "gray",
        }
      }
    },
  ];

  const paginationMeta = {
    currentPage,
    pageSize,
    totalItems: dummyTransactions.length,
    totalPages: Math.ceil(dummyTransactions.length / pageSize),
    totalRows: dummyTransactions.length,
    hasPrevPage: currentPage > 1,
    hasNextPage: currentPage < Math.ceil(dummyTransactions.length / pageSize),
    currentRows: Math.min(pageSize, dummyTransactions.length - (currentPage - 1) * pageSize),
  };

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = dummyTransactions.slice(startIndex, endIndex);

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <Table
        columns={columns}
        data={currentData}
        pagination={{
          meta: paginationMeta,
          onPageChange: handlePageChange,
          showTotal: true,
        }}
        rowActions={[
          { 
            label: "View Details", 
            icon: "Eye", 
            onClick: (transaction) => handleRowAction(transaction, "view")
          },
          { 
            label: "Edit", 
            icon: "Edit", 
            onClick: (transaction) => handleRowAction(transaction, "edit")
          },
          { 
            label: "Delete", 
            icon: "Trash", 
            onClick: (transaction) => handleRowAction(transaction, "delete"),
            variant: "danger"
          },
        ]}
      />
    </div>
  );
};

export default TransactionsTable;