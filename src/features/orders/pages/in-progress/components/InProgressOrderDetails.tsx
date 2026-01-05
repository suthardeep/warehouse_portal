import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/base/Button';
import { ColumnDef } from '@/components/table/table.types';
import { Table } from '@/components/table/Table';
import Chip from '@/components/base/Chip';

interface Product {
  id: string;
  orderId: string;
  productName: string;
  sku: string;
  imageUrl: string;
  category: string;
  location: string;
  expiryDate: string;
  qty: number;
  vendor: string;
  origin: string;
}

interface UpdateEntry {
  id: string;
  date: string;
  activity: string;
}

interface InProgressOrderDetailsProps {
  orderId: string;
  deliveryType?: 'custom' | 'regular';
  className?: string;
}

export const InProgressOrderDetails: React.FC<InProgressOrderDetailsProps> = ({ 
  orderId,
  deliveryType = 'regular',
  className 
}) => {
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  // Dummy data in state
  const [shipmentData] = useState({
    customerName: 'Darmesh Mehta',
    customerId: '123456',
    customerInitials: 'DM',
    receivedOn: 'Mar 25, 2025, 13:15',
    deliveryService: {
      name: 'Blue Dart',
      label: 'BLUE DART'
    },
    lastUpdatedOn: 'Jan 01, 2026, 16:30',
    status: 'Ready to Pick'
  });

  const [deliveryStaff] = useState({
    name: 'Joseph Trump',
    phone: '+91 987654321'
  });

  const [products] = useState<Product[]>([
    {
      id: '238474',
      orderId: '238474',
      productName: 'OnePlus 7Pro',
      sku: 'NK-BS-M-US10-BL',
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100',
      category: 'Electronics',
      location: 'Ahmedabad',
      expiryDate: 'Mar 25, 2025',
      qty: 5,
      vendor: 'Ollie',
      origin: 'France'
    },
    {
      id: '659854',
      orderId: '659854',
      productName: 'Magic Mouse',
      sku: 'NK-BS-M-US10-BL',
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100',
      category: 'Electronics',
      location: 'Chandlodiya',
      expiryDate: 'Mar 20, 2025',
      qty: 2,
      vendor: 'Max',
      origin: 'Poland'
    },
    {
      id: '854763',
      orderId: '854763',
      productName: 'Wooden Chair',
      sku: 'NK-BS-M-US11-BL',
      imageUrl: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=100',
      category: 'Home Decor',
      location: 'Gota',
      expiryDate: 'Mar 15, 2025',
      qty: 1,
      vendor: 'Traci',
      origin: 'Thailand'
    },
    {
      id: '652354',
      orderId: '652354',
      productName: 'Air Jordan',
      sku: 'NK-BS-M-US12-BL',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
      category: 'Shoes',
      location: 'Ahmedabad',
      expiryDate: 'Mar 10, 2025',
      qty: 8,
      vendor: 'Darren',
      origin: 'Spain'
    }
  ]);

  const [updates] = useState<UpdateEntry[]>([
    { id: '1', date: 'Feb 15, 2025, 10:21', activity: 'Picked from Warehouse' },
    { id: '2', date: 'Feb 22, 2025, 01:45', activity: 'Arrived at Company Location' },
    { id: '3', date: 'Mar 05, 2025, 11:30', activity: 'Left for Indore' },
    { id: '4', date: 'Mar 10, 2025, 09:00', activity: 'Arrived at Indore Hub' }
  ]);

  const productColumns: ColumnDef<Product>[] = [
    {
      key: 'orderId',
      header: 'ORDER ID',
      sortable: true,
      cellType: 'custom',
      cellClassName: 'text-primary',
      render: (row) => (
        <button
          className="text-primary hover:underline"
          onClick={(e) => {
            e.stopPropagation();
            console.log('Order ID clicked:', row.orderId);
          }}
        >
          {row.orderId}
        </button>
      )
    },
    {
      key: 'product',
      header: 'PRODUCT',
      cellType: 'custom',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.imageUrl}
            className="w-10 h-10 rounded-md object-cover"
            alt={row.productName}
          />
          <div>
            <div className="font-light">{row.productName}</div>
            <div className="text-xs text-body-content">{row.sku}</div>
          </div>
        </div>
      )
    },
    {
      key: 'category',
      header: 'CATEGORY',
      cellType: 'text',
      sortable: true
    },
    {
      key: 'expiryDate',
      header: 'EXPIRY DATE',
      cellType: 'text',
      sortable: true
    },
    {
      key: 'qty',
      header: 'QTY',
      cellType: 'text',
      align: 'right',
      sortable: true
    },
    {
      key: 'vendor',
      header: 'VENDOR',
      cellType: 'text',
      sortable: true
    },
    {
      key: 'origin',
      header: 'ORIGIN',
      cellType: 'text',
      sortable: true
    }
  ];

  const updateColumns: ColumnDef<UpdateEntry>[] = [
    {
      key: 'date',
      header: 'DATE',
      cellType: 'text',
      sortable: true
    },
    {
      key: 'activity',
      header: 'Activity',
      cellType: 'text',
      sortable: true
    }
  ];

  const handleChangeDeliveryStaff = () => {
    console.log('Change delivery staff clicked');
  };

  return (
    <div className={cn("h-screen bg-base-2", className)}>
      <div className="space-y-2 py-4">
        {/* Shipment Details Header */}
        <div className="bg-base-1">
          <div className="px-6 py-3 border-b border-base-content/20">
            <div className="flex items-center justify-between">
              <h1 className="text-base font-normal text-base-content">Shipment Details</h1>
              <Chip label={shipmentData.status} color="green" className='px-2 py-2' />
            </div>
          </div>

          <div className="px-6 py-5">
            {/* Two Column Layout */}
            <div className="grid grid-cols-2 gap-x-24 gap-y-6">
              {/* Left Column - Customer Info */}
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-neutral/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-base-content">{shipmentData.customerInitials}</span>
                </div>
                <div>
                  <h3 className="text-base font-medium text-base-content mb-0.5">{shipmentData.customerName}</h3>
                  <p className="text-sm text-body-content">{shipmentData.customerId}</p>
                </div>
              </div>

              {/* Right Column - Received On */}
              <div>
                <p className="text-base font-medium text-base-content mb-0.5">{shipmentData.receivedOn}</p>
                <p className="text-sm text-body-content">Received On</p>
              </div>

              {/* Left Column - Delivery Service */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs font-bold">
                    {shipmentData.deliveryService.label}
                  </div>
                  <span className="text-base font-medium text-base-content">{shipmentData.deliveryService.name}</span>
                </div>
                <p className="text-sm text-body-content">Delivered By</p>
              </div>

              {/* Right Column - Last Updated */}
              <div>
                <p className="text-base font-medium text-base-content mb-0.5">{shipmentData.lastUpdatedOn}</p>
                <p className="text-sm text-body-content">Last Updated On</p>
              </div>
            </div>
          </div>

          {/* Delivery Staff Section - Only for Custom Delivery */}
          {deliveryType === 'custom' && (
            <div className="mt-5 py-2">
              <div className="px-6 py-4 border border-base-content/20 rounded-lg mx-6 mb-6">
                <h3 className="text-base font-normal text-base-content mb-4">Delivery Staff</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-base font-medium text-base-content">{deliveryStaff.name}</h4>
                    <p className="text-sm text-body-content">{deliveryStaff.phone}</p>
                  </div>
                  <div>
                    <h4 className="text-base font-medium text-base-content">{deliveryStaff.phone}</h4>
                    <p className="text-sm text-body-content">Contact Number</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Updates Section - Only for Regular Delivery */}
          {deliveryType === 'regular' && updates.length > 0 && (
            <div className="mt-5 py-2">
              <div className="px-6 py-4 border border-base-content/20 rounded-lg mx-6 mb-6">
                <div className="-mx-6 -mt-4">
                  <Table<UpdateEntry>
                    data={updates}
                    columns={updateColumns}
                    rowKey="id"
                    hoverable
                    containsAction={false}
                    title="Updates"
                  />
                </div>
                <div className="mt-4 text-sm text-body-content flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full border border-body-content flex items-center justify-center flex-shrink-0">
                    <span className="text-xs">i</span>
                  </div>
                  The details will be fetched from the third-party shipping service
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products Table Section */}
        <div className="bg-base-1 rounded-lg mt-6">
          <div className="px-6 py-4">
            <Table<Product>
              data={products}
              columns={productColumns}
              rowKey="id"
              hoverable
              containsAction={false}
              title="Products"
              selectable={deliveryType === 'custom'}
              selectedRows={deliveryType === 'custom' ? selectedRows : undefined}
              onSelectionChange={deliveryType === 'custom' ? setSelectedRows : undefined}
            />
          </div>

          {/* Footer Actions - Different based on delivery type */}
          {deliveryType === 'custom' && (
            <div className="flex items-center justify-end px-6 py-4 border-t border-base-content/10">
              <Button
                variant="filled"
                size="md"
                onClick={handleChangeDeliveryStaff}
                className="bg-primary text-primary-content"
              >
                Change Delivery Staff
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InProgressOrderDetails;