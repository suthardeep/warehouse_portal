import React from 'react';
import { Icon } from '@/components/base/Icon';
import type { Address } from '../types/shipment';

interface ShipmentDetailsProps {
  fromAddress: Address;
  toAddress: Address;
}

const ShipmentDetails: React.FC<ShipmentDetailsProps> = ({ fromAddress, toAddress }) => {
  return (
    <div>
      <h3 className="text-base font-medium text-base-content mb-4">Shipment Details</h3>
      
      <div className="space-y-8">
        {/* From Address */}
        <div className="bg-base-1 rounded-xl p-4 flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
            <Icon name="Warehouse" size={20} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-body-content/70 mb-1">From</p>
            <div className="text-base text-body-content/70">
              <p>{fromAddress.name}, {fromAddress.address},</p>
              <p>{fromAddress.city}, {fromAddress.state} {fromAddress.pincode}</p>
            </div>
          </div>
        </div>

        {/* To Address */}
        <div className="bg-base-1 rounded-xl p-4 flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-md flex items-center justify-center">
            <Icon name="Home" size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-body-content/70 mb-1">To</p>
            <div className="text-base text-body-content/70">
              <p>{toAddress.name}, {toAddress.address},</p>
              <p>{toAddress.city}, {toAddress.state} {toAddress.pincode}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentDetails;