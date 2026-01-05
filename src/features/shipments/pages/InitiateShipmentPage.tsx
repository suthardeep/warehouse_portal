import React, { useState } from 'react';
import { Button } from '@/components/base/Button';
import ShipmentDetails from '../components/ShipmentDetails';
import ShipmentDataForm from '../components/ShipmentDataForm';
import DeliveryPartnerCard from '../components/DeliveryPartnerCard';
import CustomDeliveryModal from '../components/CustomDeliveryModal';
import ShipmentConfirmationModal from '../components/ShipmentConfirmationModal';
import type { ShipmentBox, DeliveryPartner, DeliveryStaff, Address, CreateShipmentPayload } from '../types/shipment';

interface InitiateShipmentPageProps {
  orderId?: string;
}

export const InitiateShipmentPage: React.FC<InitiateShipmentPageProps> = ({ orderId }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showCustomDeliveryModal, setShowCustomDeliveryModal] = useState(false);
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  
  // Mock delivery staff data
  const deliveryStaff: DeliveryStaff[] = [
    {
      id: 'staff-1',
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'rajesh@aavak.com',
      isAvailable: true,
      currentOrders: 2,
    },
    {
      id: 'staff-2',
      name: 'Amit Patel',
      phone: '+91 87654 32109',
      email: 'amit@aavak.com',
      isAvailable: true,
      currentOrders: 1,
    },
  ];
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
    name: 'TCS Ltd',
    address: '13th Floor, B-Square 2, Iscon-Ambali Road, Vikramnagar',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380054',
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

  const handleConfirm = () => {
    const selectedPartner = deliveryPartners.find(p => p.isSelected);
    if (!selectedPartner) return;

    // If custom delivery is selected, show custom delivery modal
    if (selectedPartner.type === 'CUSTOM') {
      setShowCustomDeliveryModal(true);
      return;
    }

    // For standard delivery partners, call API and show confirmation dialog
    handleConfirmShipment();
  };

  const handleConfirmShipment = async () => {
    const selectedPartner = deliveryPartners.find(p => p.isSelected);
    if (!selectedPartner) return;

    const payload: CreateShipmentPayload = {
      fromAddress,
      toAddress,
      boxes: boxes.map(({ id, ...box }) => box),
      deliveryPartnerId: selectedPartner.id,
      orderId,
    };

    setIsLoading(true);
    try {
      console.log('Shipment data:', payload);
      // TODO: Add API call here
      // await createShipment(payload);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show confirmation dialog after successful shipment creation
      setShowConfirmationDialog(true);
      
      // TODO: Show success toast and navigate back
      // toast.success('Shipment initiated successfully!');
      // navigate back to ready-to-ship page
    } catch (error) {
      console.error('Failed to create shipment:', error);
      // TODO: Show error toast
      // toast.error('Failed to initiate shipment');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomDeliveryAssign = (staffId: string) => {
    console.log('Assigning to staff:', staffId);
    setShowCustomDeliveryModal(false);
    setShowConfirmationDialog(true);
  };

  const handleCloseAll = () => {
    setShowCustomDeliveryModal(false);
    setShowConfirmationDialog(false);
  };

  return (
    <div className="min-h-screen bg-base-2 space-y-6">
      {/* Section 1: Header + Columns */}
      <div className="bg-white">
        <div className="border-b border-base-content/20 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-xl font-medium text-base-content">
              Initiate Shipment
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

          {/* Footer Actions */}
         
        </div>

        
      </div>


       <div className="flex items-center justify-end gap-3 px-4">
            <Button 
              variant="outline" 
              onClick={() => window.history.back()}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button 
              variant="filled" 
              color="primary" 
              onClick={handleConfirm}
              disabled={isLoading}
              isLoading={isLoading}
            >
              Confirm
            </Button>
          </div>

      {/* Custom Delivery Modal - Only shows when custom delivery is selected */}
      <CustomDeliveryModal
        isOpen={showCustomDeliveryModal}
        onClose={() => setShowCustomDeliveryModal(false)}
        onAssign={handleCustomDeliveryAssign}
        orderId={orderId}
        deliveryStaff={deliveryStaff}
        isLoading={isLoading}
      />

      {/* Shipment Confirmation Modal - Shows after confirm is clicked */}
      <ShipmentConfirmationModal
        isOpen={showConfirmationDialog}
        onClose={handleCloseAll}
        orderId={orderId}
        deliveryPartner={deliveryPartners.find(p => p.isSelected)?.name}
      />
    </div>
  );
};