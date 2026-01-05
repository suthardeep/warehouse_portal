import React, { useState } from 'react';
import { useParams } from '@tanstack/react-router';
import { Table } from '@/components/table/Table';
import { ColumnDef } from '@/components/table/table.types';
import StaffDetailsCard from '../components/StaffDetailsCard';
import { cn } from '@/utils/helpers';

interface DeliveryOrder {
  id: string;
  orderId: string;
  amount: number;
  noOfProducts: number;
  paymentType: 'Pre-Paid' | 'COD';
  status: 'Ready to Pick' | 'On the Way' | 'Delivered';
}

const dummyDeliveries: DeliveryOrder[] = [
  {
    id: '1',
    orderId: '1234',
    amount: 5500,
    noOfProducts: 26,
    paymentType: 'Pre-Paid',
    status: 'Ready to Pick'
  },
  {
    id: '2',
    orderId: '1234',
    amount: 0,
    noOfProducts: 53,
    paymentType: 'COD',
    status: 'On the Way'
  },
  {
    id: '3',
    orderId: '1234',
    amount: 5500,
    noOfProducts: 100,
    paymentType: 'Pre-Paid',
    status: 'Ready to Pick'
  },
  {
    id: '4',
    orderId: '1234',
    amount: 0,
    noOfProducts: 0,
    paymentType: 'Pre-Paid',
    status: 'Ready to Pick'
  }
];

const dummyCompletedDeliveries: DeliveryOrder[] = [
  {
    id: '5',
    orderId: '1235',
    amount: 3200,
    noOfProducts: 15,
    paymentType: 'COD',
    status: 'Delivered'
  },
  {
    id: '6',
    orderId: '1236',
    amount: 7800,
    noOfProducts: 42,
    paymentType: 'Pre-Paid',
    status: 'Delivered'
  }
];

const columns: ColumnDef<DeliveryOrder>[] = [
  {
    key: "orderId",
    header: "ORDER ID",
    sortable: true,
    cellType: "text",
  },
  {
    key: "amount",
    header: "AMOUNT",
    sortable: true,
    cellType: "custom",
    render: (row) => (
      <span className="font-medium">
        {row.amount > 0 ? `₹ ${row.amount.toLocaleString('en-IN')}` : '-'}
      </span>
    )
  },
  {
    key: "noOfProducts",
    header: "NO. OF PRODUCTS",
    sortable: true,
    cellType: "text",
    align: "center",
  },
  {
    key: "paymentType",
    header: "PAYMENT TYPE",
    cellType: "badge",
    align: "center",
    badgeConfig: {
      colorMap: {
        "Pre-Paid": "green",
        "COD": "blue",
      }
    }
  },
  {
    key: "status",
    header: "STATUS",
    cellType: "badge",
    align: "center",
    badgeConfig: {
      colorMap: {
        "Ready to Pick": "green",
        "On the Way": "blue",
        "Delivered": "gray",
      }
    }
  },
];

const StaffDetailsPage: React.FC = () => {
  const { staffId } = useParams({ strict: false }) as { staffId?: string };
  const [activeTab, setActiveTab] = useState<'in-progress' | 'completed'>('in-progress');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const currentData = activeTab === 'in-progress' ? dummyDeliveries : dummyCompletedDeliveries;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowAction = (order: DeliveryOrder, action: string) => {
    console.log(`${action} order:`, order.orderId);
  };

  const paginationMeta = {
    currentPage,
    pageSize,
    totalItems: currentData.length,
    totalPages: Math.ceil(currentData.length / pageSize),
    totalRows: currentData.length,
    hasPrevPage: currentPage > 1,
    hasNextPage: currentPage < Math.ceil(currentData.length / pageSize),
    currentRows: Math.min(pageSize, currentData.length - (currentPage - 1) * pageSize),
  };

  return (
    <div className=" ">
      <div className="max-w-7xl  space-y-4">
        {/* Header */}
      

        {/* Staff Details Card */}
        <StaffDetailsCard
          staffName="Darmesh Mehta"
          phoneNumber="+91 9876543210"
          cashInHand={9240}
          email="example@mail.com"
          joinedSince="Jan 12, 2014"
          age={25}
          gender="Male"
        />

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="flex border-b border-base-content/10">
            <button
              onClick={() => setActiveTab('in-progress')}
              className={cn(
                "flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors flex-1",
                activeTab === 'in-progress'
                  ? "border-primary text-primary"
                  : "border-transparent text-body-content hover:text-base-content"
              )}
            >
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              Deliveries in Progress
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={cn(
                "flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors flex-1",
                activeTab === 'completed'
                  ? "border-primary text-primary"
                  : "border-transparent text-body-content hover:text-base-content"
              )}
            >
              <div className="w-2 h-2 rounded-full bg-gray-400"></div>
              Completed Deliveries
            </button>
          </div>

          {/* Table */}
          <div className="p-0">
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
                  onClick: (order) => handleRowAction(order, "view")
                },
                { 
                  label: "Edit", 
                  icon: "Edit", 
                  onClick: (order) => handleRowAction(order, "edit")
                },
                { 
                  label: "Cancel", 
                  icon: "X", 
                  onClick: (order) => handleRowAction(order, "cancel")
                },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffDetailsPage;