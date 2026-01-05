import {Button} from "@/components/base/Button";
import Icon from "@/components/base/Icon";
import { Input } from "@/components/base/Input";
import React, { useState } from "react";

interface RequestStockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (quantity: number) => void;
  productTitle: string;
  productSku: string;
  productImage: string;
}

export const RequestStockModal: React.FC<RequestStockModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  productTitle,
  productSku,
  productImage,
}) => {
  const [quantity, setQuantity] = useState<string>("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    const numQuantity = parseInt(quantity);
    if (numQuantity && numQuantity > 0) {
      onSubmit(numQuantity);
      setQuantity("");
    }
  };

  const handleCancel = () => {
    setQuantity("");
    onClose();
  };

  return (
    <>
      {/* Backdrop - Fixed positioning covering entire viewport */}
      <div
        className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-40 "
        style={{ margin: 0, padding: 0 }}
        onClick={handleCancel}
      />

      <div 
        className="fixed top-0 left-0 right-0 bottom-0 z-50 flex items-center justify-center overflow-y-auto"
        style={{ margin: 0 }}
      >
        <div className="p-4 w-full flex items-center justify-center min-h-full rounded-full">
          <div
            className="bg-white rounded-lg shadow-xl w-full max-w-lg rounded-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-base-content/10 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-base-content truncate max-w-[300px]">
                    {productTitle}
                  </h2>
                  <p className="text-sm text-body-content mt-1">{productSku}</p>
                </div>
                <button
                  onClick={handleCancel}
                  className="text-body-content hover:text-base-content p-1"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="bg-base-2 rounded-lg overflow-hidden mb-4 h-48">
                <img
                  src={productImage}
                  alt={productTitle}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="mb-6">
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e: any) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  label="Suggested Quantity"
                  min="1"
                  className="mb-0"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleCancel}
                  color="primary"
                  variant="outline"
                  size="md"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  variant="filled"
                  color="primary"
                  size="md"
                  className="flex-1"
                  disabled={!quantity || parseInt(quantity) <= 0}
                >
                  Submit Request
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};