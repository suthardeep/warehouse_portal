import React from 'react';
import { cn } from '@/utils/helpers';
import { Icon } from '@/components/base/Icon';
import type { DeliveryPartner } from '../types/shipment';

interface DeliveryPartnerCardProps {
  partner: DeliveryPartner;
  onSelect: (partnerId: string) => void;
}

const DeliveryPartnerCard: React.FC<DeliveryPartnerCardProps> = ({ partner, onSelect }) => {
  return (
    <div
      className={cn(
        "relative border rounded-lg p-4 cursor-pointer transition-all duration-200 w-full max-w-xl",
        partner.isSelected 
          ? "border-primary bg-primary/5" 
          : "border-base-3 hover:border-primary/40 hover:bg-base-2/50"
      )}
      onClick={() => onSelect(partner.id)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-base-2 rounded-lg flex items-center justify-center overflow-hidden">
            {partner.logo ? (
              <img 
                src={partner.logo} 
                alt={partner.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <Icon name="Truck" size={20} className="text-body-content" />
            )}
          </div>
          <div>
            <h4 className="text-sm font-medium text-primary">{partner.name}</h4>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">
            {partner.currency} {partner.price}
          </span>
          <div className={cn(
            "flex items-center justify-center rounded-full border-2 transition-all duration-200 cursor-pointer shrink-0 size-5",
            partner.isSelected 
              ? "border-primary" 
              : "border-input-border"
          )}>
            {partner.isSelected && (
              <div className="rounded-full bg-primary size-3" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryPartnerCard;