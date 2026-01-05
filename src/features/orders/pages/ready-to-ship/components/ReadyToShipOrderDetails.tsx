import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/base/Button';
import { ColumnDef } from '@/components/table/table.types';
import { OrderInfoCard } from '../../order-info/components/OrderInfoCard';
import { Table } from '@/components/table/Table';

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

interface ReadyToShipOrderDetailsProps {
  orderId: string;
  className?: string;
}

export const ReadyToShipOrderDetails: React.FC<ReadyToShipOrderDetailsProps> = ({ orderId, className }) => {
  const navigate = useNavigate();
  const products: Product[] = [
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
    },
    {
      id: '652355',
      orderId: '652355',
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
  ];

  const columns: ColumnDef<Product>[] = [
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
      key: 'location',
      header: 'LOCATION',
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

  const handlePrintInvoice = () => {
    console.log('Print Invoice clicked for order:', orderId);
  };

  const handleInitiateShipment = () => {
    navigate({
      to: '/orders/ready-to-ship/shipment',
      search: { orderId }
    });
  };

  return (
    <div className={cn(" bg-base-2", className)}>
      <div className="space-y-6">
        <OrderInfoCard
          customerName="Darmesh Mehta"
          phoneNumber="+91 9*********"
          address="TCS Ltd, 13th Floor, B-Square 2, Iscon-Ambali Road, Vikramnagar, Ahmedabad, Gujarat 380054."
          orderId={orderId}
          totalProducts={5}
          receivedOn="Mar 25, 2025, 13:15"
          payment={5500}
          paymentMethod="COD"
        />

        {/* Products Table Section */}
        <div className="bg-base-1 rounded-lg">
          <div className="p-0">
            <Table<Product>
              data={products}
              columns={columns}
              rowKey="id"
              hoverable
              containsAction={false}
              selectable={true}
              title='Products'
              // No row actions for ready-to-ship orders
              // No table actions for ready-to-ship orders
            />
          </div>

          {/* Footer Actions for Ready to Ship */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-base-content/10">
            <Button
              variant="outline"
              size="md"
              onClick={handlePrintInvoice}
              className="text-body-content border-base-content/20"
            >
              Print Invoice & Labels
            </Button>
           
            <Button
              variant="filled"
              size="md"
              onClick={handleInitiateShipment}
              className="bg-primary text-primary-content"
            >
              Initiate Shipment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadyToShipOrderDetails;