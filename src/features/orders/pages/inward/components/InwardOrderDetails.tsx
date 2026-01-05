import React, { useState } from 'react';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/base/Button';
import { ColumnDef } from '@/components/table/table.types';
import { Table } from '@/components/table/Table';
import Icon from '@/components/base/Icon';
import getInitials from '../../order-info/utils/getInitials';
import ShipmentDetails from '@/features/shipments/components/ShipmentDetails';
import ShipmentDataForm from '@/features/shipments/components/ShipmentDataForm';
import DeliveryPartnerCard from '@/features/shipments/components/DeliveryPartnerCard';
import type { ShipmentBox, DeliveryPartner, Address } from '@/features/shipments/types/shipment';

interface Product {
  id: string;
  productName: string;
  sku: string;
  imageUrl: string;
  category: string;
  productSize: string;
  expiryDate: string;
  collectionQty: number;
  vendor: string;
  weight: string;
}

interface InwardOrderDetailsProps {
  orderId: string;
  customerName?: string;
  phoneNumber?: string;
  address?: string;
  totalProducts?: number;
  rejectionReason?: string;
  inwardReceived?: string;
  className?: string;
}

export const InwardOrderDetails: React.FC<InwardOrderDetailsProps> = ({ 
  orderId,
  customerName = "Darmesh Mehta",
  phoneNumber = "+91 9*********",
  address = "TCS Ltd, 13th Floor, B-Square 2, Iscon-Ambali Road, Vikramnagar, Ahmedabad, Gujarat 380054.",
  totalProducts = 5,
  rejectionReason = "Quality Issues",
  inwardReceived = "Mar 25, 2025, 13:15",
  className 
}) => {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [showSchedulePickup, setShowSchedulePickup] = useState(false);
  
  // Shipment data state
  const [boxes, setBoxes] = useState<ShipmentBox[]>([
    {
      id: '1',
      height: 26,
      width: 12,
      length: 87,
      weight: 67,
      isFragile: false,
    },
  ]);

  const [deliveryPartners, setDeliveryPartners] = useState<DeliveryPartner[]>([
    {
      id: 'blue-dart',
      name: 'Blue Dart',
      type: 'BLUE_DART',
      logo: '',
      price: 38,
      currency: '₹',
      estimatedDays: 2,
      isSelected: true,
    },
    {
      id: 'custom',
      name: 'Custom Delivery',
      type: 'CUSTOM',
      logo: '',
      price: 0,
      currency: '₹',
      estimatedDays: 1,
      isSelected: false,
    },
  ]);

  const fromAddress: Address = {
    name: '007 Aavak Warehouse',
    address: 'Sindhubhavan Road, Near Taj Hotel',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380007',
  };

  const toAddress: Address = {
    name: customerName,
    address: address,
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380054',
  };

  const products: Product[] = [
    {
      id: '1',
      productName: 'OnePlus 7Pro',
      sku: 'NK-BS-M-US10-BL',
      imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=100',
      category: 'Electronics',
      productSize: '12 cm | 10 cm | 15 cm',
      expiryDate: 'Mar 25, 2025',
      collectionQty: 5,
      vendor: 'Ollie',
      weight: '1 KG'
    },
    {
      id: '2',
      productName: 'Magic Mouse',
      sku: 'NK-BS-M-US10-BL',
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100',
      category: 'Electronics',
      productSize: '12 cm | 10 cm | 15 cm',
      expiryDate: 'Mar 20, 2025',
      collectionQty: 2,
      vendor: 'Max',
      weight: '2 KG'
    },
    {
      id: '3',
      productName: 'Wooden Chair',
      sku: 'NK-BS-M-US11-BL',
      imageUrl: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=100',
      category: 'Home Decor',
      productSize: '12 cm | 10 cm | 15 cm',
      expiryDate: 'Mar 15, 2025',
      collectionQty: 1,
      vendor: 'Traci',
      weight: '4 KG'
    },
    {
      id: '4',
      productName: 'Air Jordan',
      sku: 'NK-BS-M-US12-BL',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
      category: 'Shoes',
      productSize: '12 cm | 10 cm | 15 cm',
      expiryDate: 'Mar 10, 2025',
      collectionQty: 8,
      vendor: 'Darren',
      weight: '4 KG'
    },
    {
      id: '5',
      productName: 'Air Jordan',
      sku: 'NK-BS-M-US12-BL',
      imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
      category: 'Shoes',
      productSize: '12 cm | 10 cm | 15 cm',
      expiryDate: 'Mar 10, 2025',
      collectionQty: 8,
      vendor: 'Darren',
      weight: '5 KG'
    }
  ];

  const columns: ColumnDef<Product>[] = [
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
      key: 'productSize',
      header: 'PRODUCT SIZE',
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
      key: 'collectionQty',
      header: 'COLLECTION QTY',
      cellType: 'text',
      align: 'center',
      sortable: true
    },
    {
      key: 'vendor',
      header: 'VENDOR',
      cellType: 'text',
      sortable: true
    },
    {
      key: 'weight',
      header: 'WEIGHT',
      cellType: 'text',
      sortable: true
    }
  ];

  const handleAssignPickup = () => {
    setShowSchedulePickup(true);
  };

  const handleBoxChange = (boxId: string, field: keyof ShipmentBox, value: string | boolean | number) => {
    setBoxes(prev => prev.map(box => 
      box.id === boxId ? { ...box, [field]: value } : box
    ));
  };

  const handleAddBox = () => {
    const newBox: ShipmentBox = {
      id: Date.now().toString(),
      height: 0,
      width: 0,
      length: 0,
      weight: 0,
      isFragile: false,
    };
    setBoxes(prev => [...prev, newBox]);
  };

  const handleRemoveBox = (boxId: string) => {
    setBoxes(prev => prev.filter(box => box.id !== boxId));
  };

  const handlePartnerSelect = (partnerId: string) => {
    setDeliveryPartners(prev => prev.map(partner => ({
      ...partner,
      isSelected: partner.id === partnerId,
    })));
  };

  return (
    <div className={cn(" bg-base-2", className)}>
      <div className="space-y-4">
        {/* Customer Info Card */}
        <div className="w-full bg-base-1 rounded-lg">
          {/* Order Details Header */}
          <div className="px-6 py-4 border-b border-base-content/20">
            <h1 className="text-base font-medium text-base-content">Order Details</h1>
          </div>

          {/* Customer Info Section */}
          <div className="flex items-center justify-between px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-neutral/10 flex items-center justify-center">
                <span className="text-base font-semibold text-base-content">
                  {getInitials(customerName)}
                </span>
              </div>
              
              <div className="flex flex-col gap-0.5">
                <h2 className="text-base font-semibold text-base-content">
                  {customerName}
                </h2>
                <p className="text-sm text-body-content">
                  {phoneNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 max-w-2xl">
              <div className="mt-0.5 w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                <Icon name='MapPin' className="w-3.5 h-3.5 text-primary" />
              </div>
              <p className="text-sm text-base-content text-right leading-snug">
                {address}
              </p>
            </div>
          </div>

          {/* Inward Info Section */}
          <div className="px-6 pb-4">
            <div className="py-3">
              <div className="flex items-start gap-4">
                {/* Total Products */}
                <div className="flex flex-col gap-1 flex-1">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-primary-50">
                    <span className="text-base font-semibold text-primary">
                      {totalProducts}
                    </span>
                  </div>
                  <p className="text-sm text-body-content">
                    Total Products
                  </p>
                </div>

                <div className="w-px h-10 bg-base-content/10"></div>

                {/* Rejection Reason */}
                <div className="flex flex-col gap-1 flex-1">
                  <p className="text-base font-medium text-base-content">
                    {rejectionReason}
                  </p>
                  <p className="text-sm text-body-content">
                    Rejection Reason
                  </p>
                </div>

                <div className="w-px h-10 bg-base-content/10"></div>

                {/* Inward Received */}
                <div className="flex flex-col gap-1 flex-1">
                  <p className="text-base font-medium text-base-content">
                    {inwardReceived}
                  </p>
                  <p className="text-sm text-body-content">
                    Inward Received
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Table Section */}
        <div className="bg-base-1 rounded-lg">
          <div className=" pb-6">
            <Table<Product>
              data={products}
              columns={columns}
              rowKey="id"
              hoverable
              containsAction={false}
              title='Products'
            />
          </div>

          {/* Footer Actions */}
          {!showSchedulePickup && (
            <div className="flex items-center justify-end px-6 py-4 border-t border-base-content/10">
              <Button
                variant="filled"
                size="md"
                onClick={handleAssignPickup}
                className="bg-primary text-primary-content"
              >
                Assign Pickup
              </Button>
            </div>
          )}
        </div>

        {/* Schedule Pickup Section - Shows after Assign Pickup is clicked */}
        {showSchedulePickup && (
          <div className="space-y-6">
            {/* Section 1: Header + Columns */}
            <div className="bg-white">
              <div className="border-b border-base-content/20 px-6 py-4">
                <div className="max-w-7xl mx-auto">
                  <p className="text-xl font-medium text-base-content">
                    Schedule Pickup
                  </p>
                </div>
              </div>

              {/* Main Content */}
              <div className="max-w-7xl mx-auto px-6 py-6">
                {/* Content Row with Vertical Border */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative">
                  {/* Left: Shipment Details */}
                  <div>
                    <ShipmentDetails fromAddress={fromAddress} toAddress={toAddress} />
                  </div>

                  {/* Vertical Border */}
                  <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-base-content/20" style={{ transform: 'translateX(-0.75rem)' }}></div>

                  {/* Right: Shipment Data */}
                  <div>
                    <ShipmentDataForm
                      boxes={boxes}
                      onBoxChange={handleBoxChange}
                      onAddBox={handleAddBox}
                      onRemoveBox={handleRemoveBox}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Delivery Partner + Footer */}
            <div className="bg-white">
              {/* Full width border with heading */}
              <div className="border-b border-base-content/20">
                <div className="max-w-7xl mx-auto px-6 py-4">
                  <h3 className="text-lg font-semibold text-base-content">Delivery Partner</h3>
                </div>
              </div>
              
              {/* Content */}
              <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
                <div className="space-y-3">
                  {deliveryPartners.map(partner => (
                    <DeliveryPartnerCard
                      key={partner.id}
                      partner={partner}
                      onSelect={handlePartnerSelect}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-3 px-4">
              <Button 
                variant="outline" 
                onClick={() => setShowSchedulePickup(false)}
              >
                Cancel
              </Button>
              <Button 
                variant="filled" 
                color="primary" 
                onClick={() => console.log('Confirm pickup scheduling')}
              >
                Confirm
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InwardOrderDetails;