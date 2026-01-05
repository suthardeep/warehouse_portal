import React from 'react';
import { cn } from '@/utils/helpers';
import Icon from '@/components/base/Icon';
import getInitials from '../utils/getInitials';

interface OrderInfoCardProps {
  customerName?: string;
  phoneNumber?: string;
  address?: string;
  orderId?: string;
  totalProducts?: number;
  receivedOn?: string;
  payment?: number;
  paymentMethod?: string;
  className?: string;
}

export const OrderInfoCard: React.FC<OrderInfoCardProps> = ({
  customerName = "Darmesh Mehta",
  phoneNumber = "+91 9*********",
  address = "TCS Ltd, 13th Floor, B-Square 2, Iscon-Ambali Road, Vikramnagar, Ahmedabad, Gujarat 380054.",
  orderId = "123456",
  totalProducts = 5,
  receivedOn = "Mar 25, 2025, 13:15",
  payment = 5500,
  paymentMethod = "COD",
  className
}) => {
  return (
    <div className={cn("w-full bg-base-1", className)}>
      {/* Customer Info Section */}
      <div className="flex items-center justify-between px-6 py-4">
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

      {/* Order Info Section */}
      <div className="px-6 pb-4">
        <div className="border border-base-content/10 rounded-lg">
          {/* Order Info Heading */}
          <div className="px-5 py-2.5">
            <p className="text-sm font-medium text-base-content">
              Order Info.
            </p>
          </div>
          
          {/* Order Info Cards */}
          <div className="px-5 py-3">
            <div className="flex items-center">
              {/* Order ID */}
              <div className="flex flex-col gap-1 flex-1">
                <p className="text-sm font-normal text-base-content">
                  {orderId}
                </p>
                <p className="text-xs text-body-content">
                  Order ID
                </p>
              </div>

              <div className="w-px h-10 bg-base-content/10 mx-4"></div>

              {/* Total Products */}
              <div className="flex flex-col gap-1 flex-1">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-50">
                  <span className="text-sm font-medium text-primary">
                    {totalProducts}
                  </span>
                </div>
                <p className="text-xs text-body-content">
                  Total Products
                </p>
              </div>

              <div className="w-px h-10 bg-base-content/10 mx-4"></div>

              {/* Received On */}
              <div className="flex flex-col gap-1 flex-1">
                <p className="text-sm font-normal text-base-content">
                  {receivedOn}
                </p>
                <p className="text-xs text-body-content">
                  Received On
                </p>
              </div>

              <div className="w-px h-10 bg-base-content/10 mx-4"></div>

              {/* Payment */}
              <div className="flex flex-col gap-1 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-base-content">
                    {payment.toLocaleString('en-IN')} INR
                  </p>
                  <span className="px-2 py-0.5 rounded bg-primary text-primary-content text-xs font-medium">
                    {paymentMethod}
                  </span>
                </div>
                <p className="text-xs text-body-content">
                  Payment
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};