import React, { useState } from 'react';
import Dialog from '@/components/compound/Dialog';
import { Input } from '@/components/base/Input';
import Dropdown from '@/components/base/Dropdown';

interface Product {
  id: string;
  orderId: string;
  productName: string;
  productCode: string;
  productImage: string;
  category: string;
  location: string;
  expiryDate: string;
  quantity: number;
  vendor: string;
  origin: string;
}

interface CancelProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  onCancel: (productId: string, reason: string, details: string) => void;
}

const cancellationReasons = [
  { label: "Out of Stock", value: "out_of_stock" },
  { label: "Damaged Product", value: "damaged" },
  { label: "Customer Request", value: "customer_request" },
  { label: "Quality Issues", value: "quality_issues" },
  { label: "Supplier Issue", value: "supplier_issue" },
  { label: "Other", value: "other" }
];

const CancelProductModal: React.FC<CancelProductModalProps> = ({
  isOpen,
  onClose,
  product,
  onCancel
}) => {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [details, setDetails] = useState('');

  const handleCancel = () => {
    if (selectedReason) {
      onCancel(product.id, selectedReason, details);
      onClose();
      // Reset form
      setSelectedReason('');
      setDetails('');
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form
    setSelectedReason('');
    setDetails('');
  };

  const isFormValid = selectedReason !== '';

  return (
    <Dialog
      isOpen={isOpen}
      close={handleClose}
      title="Cancel Product"
      size="sm"
      actions={{
        secondary: {
          children: "Cancel",
          onClick: handleClose,
          variant: "outline"
        },
        primary: {
          children: "Send",
          onClick: handleCancel,
          variant: "filled",
          disabled: !isFormValid
        }
      }}
    >
      <div className="space-y-4">
        {/* Order ID */}
        <div className="text-sm text-body-content">
          Order ID: <span className="font-medium text-base-content">{product.orderId}</span>
        </div>

        {/* Product Info */}
        <div className="flex items-center gap-3 p-3 bg-base-1 rounded-lg">
          <div className="w-10 h-10 rounded-md overflow-hidden bg-base-2 flex-shrink-0">
            <img
              src={product.productImage}
              alt={product.productName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/images/product-placeholder.png";
              }}
            />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-sm text-base-content">{product.productName}</h4>
            <p className="text-xs text-body-content">{product.productCode}</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary">{product.quantity}</span>
            </div>
            <p className="text-xs text-body-content mt-1">Qty</p>
          </div>
        </div>

        {/* Cancellation Reason */}
        <div>
          <Dropdown
            label="Cancellation Reason"
            placeholder="Select Cancellation Reason"
            options={cancellationReasons}
            value={selectedReason}
            onChange={(value) => setSelectedReason(value)}
            required
            inputSize="sm"
          />
        </div>

        {/* Details */}
        <div>
          <Input
            label="Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            inputSize="md"
            placeholder="Provide additional details "
          />
        </div>
      </div> 
    </Dialog>
  );
};

export default CancelProductModal;