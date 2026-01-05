import React, { useState } from 'react';
import Dialog from '@/components/compound/Dialog';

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

interface ConfirmShipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  confirmedProducts: Product[];
  remainingProducts: Product[];
  onConfirm: (products: Product[]) => void;
  type: 'confirmed' | 'remaining';
}

const ConfirmShipmentModal: React.FC<ConfirmShipmentModalProps> = ({
  isOpen,
  onClose,
  orderId,
  confirmedProducts,
  remainingProducts,
  onConfirm,
  type
}) => {
  const [activeTab, setActiveTab] = useState<'confirmed' | 'remaining'>(type);
  
  const products = activeTab === 'confirmed' ? confirmedProducts : remainingProducts;

  const handleConfirm = () => {
    onConfirm(products);
    onClose();
  };

  const ProductItem = ({ product }: { product: Product }) => (
    <div className="flex items-center gap-3 p-3 bg-base-1 rounded-lg">
      <div className="w-12 h-12 rounded-md overflow-hidden bg-base-2 flex-shrink-0">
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
        <p className="text-xs text-body-content mt-1">{product.productCode}</p>
      </div>
      <div className="flex flex-col items-center">
        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
          <span className="text-xs font-semibold text-primary">{product.quantity}</span>
        </div>
        <p className="text-xs text-body-content mt-1">Quantity</p>
      </div>
    </div>
  );

  return (
    <Dialog
      isOpen={isOpen}
      close={onClose}
      title="Confirm Shipment"
      size="sm"
      actions={{
        secondary: {
          children: "Cancel",
          onClick: onClose,
          variant: "outline"
        },
        primary: {
          children: "Confirm",
          onClick: handleConfirm,
          variant: "filled"
        }
      }}
    >
      <div className="space-y-4">
        {/* Order ID */}
        <div className="text-sm text-body-content">
          Order ID: <span className="font-medium text-base-content">{orderId}</span>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 border-b border-base-content/10">
          <button
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'confirmed'
                ? 'border-primary text-primary'
                : 'border-transparent text-body-content hover:text-base-content'
            }`}
            onClick={() => setActiveTab('confirmed')}
          >
            Confirmed Products
          </button>
          <button
            className={`py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'remaining'
                ? 'border-primary text-primary'
                : 'border-transparent text-body-content hover:text-base-content'
            }`}
            onClick={() => setActiveTab('remaining')}
          >
            Remaining Products
          </button>
        </div>

        {/* Products List */}
        <div className="max-h-60 overflow-y-auto">
          {products.length > 0 ? (
            <div className="space-y-3">
              {products.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-body-content">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-base-2 flex items-center justify-center">
                <svg className="w-6 h-6 text-body-content/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3" />
                </svg>
              </div>
              <p className="text-sm">No {activeTab} products found</p>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default ConfirmShipmentModal;