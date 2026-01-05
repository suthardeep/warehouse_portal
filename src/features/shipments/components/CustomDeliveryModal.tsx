import React, { useState } from 'react';
import { Button } from '@/components/base/Button';
import { Icon } from '@/components/base/Icon';
import Dropdown from '@/components/base/Dropdown';
import type { DeliveryStaff } from '../types/shipment';

interface CustomDeliveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (staffId: string) => void;
  orderId?: string;
  deliveryStaff: DeliveryStaff[];
  isLoading?: boolean;
}

const CustomDeliveryModal: React.FC<CustomDeliveryModalProps> = ({
  isOpen,
  onClose,
  onAssign,
  orderId,
  deliveryStaff,
  isLoading = false,
}) => {
  const [selectedStaffId, setSelectedStaffId] = useState<string>('');

  const handleAssign = () => {
    if (selectedStaffId) {
      onAssign(selectedStaffId);
    }
  };

  const staffOptions = deliveryStaff.map(staff => ({
    value: staff.id,
    label: `${staff.name} ${staff.phone ? `(${staff.phone})` : ''}`,
    disabled: !staff.isAvailable,
  }));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-base-1 rounded-lg max-w-lg w-full flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-4 py-3 border-b border-base-content/20 flex items-center justify-between shrink-0">
          <h2 className="text-lg font-medium text-base-content">
            Custom Delivery
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-base-2 rounded-lg transition-colors"
          >
            <Icon name="X" size={20} className="text-body-content" />
          </button>
        </div>

        {/* BODY (scrollable with overflow-visible for dropdown) */}
        <div className="p-6 flex-1 overflow-visible min-h-[200px]">
          <p className="text-body-content mb-6">
            Select delivery staff to assign the order shipment.
          </p>

          <Dropdown
            label="Assign To"
            placeholder="- Select Delivery Staff -"
            options={staffOptions}
            value={selectedStaffId}
            onChange={setSelectedStaffId}
            fullWidth
            required
          />
        </div>

        {/* FOOTER (always visible) */}
        <div className="p-4 border-t border-base-3 flex items-center justify-end gap-3 shrink-0 bg-base-1">
          <Button 
            variant="outline" 
            size="md"
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button 
            variant="filled" 
            color="primary" 
            size="md"
            onClick={handleAssign}
            disabled={!selectedStaffId || isLoading}
            isLoading={isLoading}
          >
            Assign
          </Button>
        </div>

      </div>
    </div>
  );
};

export default CustomDeliveryModal;