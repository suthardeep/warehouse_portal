import React, { useState } from 'react';
import Icon from '@/components/base/Icon';
import { Button } from '@/components/base/Button';
import { bankDetails } from '../utils/dummyData';
import { DepositCashData } from '../types/payment';
import { MediaPicker } from '@/components/media-picker/MediaPicker';
import { MinimalMediaProps } from '@/components/media-picker/types/media.types';

const DepositCashPage: React.FC = () => {
  const [formData, setFormData] = useState<DepositCashData>({
    amount: 26,
    transactionId: '2313',
    depositDate: '12',
    weight: 67,
  });

  const [receiptMedia, setReceiptMedia] = useState<MinimalMediaProps[]>([]);

  const handleInputChange = (field: keyof DepositCashData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleConfirm = () => {
    console.log('Deposit cash data:', formData);
    // Handle form submission
  };

  const handleCancel = () => {
    // Navigate back or reset form
    console.log('Cancel deposit');
  };

  return (
    <div className="h-full flex flex-col rounded-lg overflow-hidden">
      {/* Header with border */}
      <div className="border-b border-base-content/20 px-6 py-4 shrink-0 bg-white">
        <h1 className="text-lg font-medium text-base-content">Deposit Cash</h1>
      </div>

      {/* Scrollable Content */}
      <div className=" flex-1 overflow-y-auto">
        <div className="flex bg-white rounded-lg p-6">
          {/* Bank Details Section - 40% */}
          <div className="w-[40%] pr-6">
            <h3 className="text-base font-medium text-base-content mb-4">Aavak Bank Details</h3>

            <div className="space-y-6">
              {/* Bank Name */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Icon name="Bank" size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-body-content font-normal">Bank Name</p>
                  <p className="text-base font-normal text-base-content">{bankDetails.bankName}</p>
                </div>
              </div>

              {/* Account Number */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
                  <Icon name="BankAccountNumber" size={20} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-body-content">Account Number</p>
                  <p className="text-base font-normal text-base-content">{bankDetails.accountNumber}</p>
                </div>
              </div>

              {/* IFSC Code */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                  <Icon name="IFSC" size={20} className="text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-body-content">IFSC Code</p>
                  <p className="text-base font-normal text-base-content">{bankDetails.ifscCode}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vertical Border */}
          <div className="w-px bg-base-content/10 mx-4 shrink-0"></div>

          {/* Transaction Details Section - 60% */}
          <div className="w-[60%] pl-6">
            <h3 className="text-base font-medium text-base-content mb-4">Transaction Details</h3>

            <div className="space-y-4">
              {/* Amount and Deposit Date */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-body-content mb-2">Amount</label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-base-content/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm text-body-content mb-2">Deposit Date</label>
                  <input
                    type="text"
                    value={formData.depositDate}
                    onChange={(e) => handleInputChange('depositDate', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-base-content/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>

              {/* Transaction ID and Weight */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-body-content mb-2">Transaction ID</label>
                  <input
                    type="text"
                    value={formData.transactionId}
                    onChange={(e) => handleInputChange('transactionId', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-base-content/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm text-body-content mb-2">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-base-content/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>
              </div>

              {/* File Upload */}
              <div>
                <MediaPicker
                  label="Upload Receipt of Deposit"
                  value={receiptMedia}
                  ids={receiptMedia.map(m => m.id).join(',')}
                  urls={receiptMedia.map(m => m.s3Url).join(',')}
                  onChange={setReceiptMedia}
                  maxFiles={2}
                  orientation="horizontal"
                  gridConfig={{
                    gap: "gap-3",
                  }}
                  sizeConfig={{
                    width: "w-full",
                    maxHeight: "max-h-none",
                  }}
                  itemSizeConfig={{
                    aspectRatio: "square",
                    width: "w-full",
                    height: "h-40",
                  }}

                  required={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons - Fixed at bottom */}
      <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-base-content/10 shrink-0">
        <Button
          variant="outline"
          size="lg"
          onClick={handleCancel}
          className="min-w-[120px]"
        >
          Cancel
        </Button>
        <Button
          variant="filled"
          size="lg"
          onClick={handleConfirm}
          className="min-w-[120px]"
        >
          Confirm
        </Button>
      </div>
    </div>
  );
};

export default DepositCashPage;