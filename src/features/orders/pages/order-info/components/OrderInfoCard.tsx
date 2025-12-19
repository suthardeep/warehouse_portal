
import React from 'react';
import { cn } from '@/utils/helpers';
import Icon from '@/components/base/Icon';
import getInitials from '../utils/getInitials';


export const OrderInfoCard: React.FC<OrderInfoCardProps> = ({
        customerName="Darmesh Mehta" ,
        phoneNumber="+91 9*********" ,
        address="TCS Ltd, 13th Floor, B-Square 2, Iscon-Ambali Road, Vikramnagar, Ahmedabad, Gujarat 380054." ,
        orderId="123456" ,
        totalProducts=5 ,
        receivedOn="Mar 25, 2025, 13:15" ,
        payment=5500 ,
        paymentMethod="COD" ,
        className
}) => {


  return (
 <div className={cn("w-full bg-base-1", className)}>
      <div className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-lg bg-base-content/20 flex items-center justify-center">
            <span className="text-lg font-semibold text-base-content">
              {getInitials(customerName)}
            </span>
          </div>
          
          <div className="flex flex-col gap-0.5">
            <h2 className="text-lg font-semibold text-base-content">
              {customerName}
            </h2>
            <p className="text-sm text-body-content">
              {phoneNumber}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 max-w-2xl">
          <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
            <Icon name='MapPin' className="w-4 h-4 text-primary" />
          </div>
          <p className="text-sm text-base-content text-right leading-relaxed">
            {address}
          </p>
        </div>
      </div>

      <div className="px-8 pb-6">
        <h3 className="text-base font-semibold text-base-content mb-4">
          Order Info.
        </h3>

        <div className="border border-base-content/10 rounded-lg px-6 py-5">
          <div className="flex items-center">
            <div className="flex flex-col gap-1.5 flex-1">
              <p className="text-2xl font-semibold text-base-content">
                {orderId}
              </p>
              <p className="text-sm text-body-content">
                Order ID
              </p>
            </div>

            <div className="w-px h-12 bg-base-content/10 mx-4"></div>

            <div className="flex flex-col gap-1.5 flex-1 items-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary-50">
                <span className="text-lg font-semibold text-primary">
                  {totalProducts}
                </span>
              </div>
              <p className="text-sm text-body-content">
                Total Products
              </p>
            </div>

            <div className="w-px h-12 bg-base-content/10 mx-4"></div>

            <div className="flex flex-col gap-1.5 flex-1">
              <p className="text-lg font-medium text-base-content">
                {receivedOn}
              </p>
              <p className="text-sm text-body-content">
                Received On
              </p>
            </div>


            <div className="flex flex-col gap-1.5 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-lg font-semibold text-base-content">
                  {payment.toLocaleString('en-IN')} INR
                </p>
                <span className="px-2.5 py-1 rounded bg-primary text-primary-content text-xs font-medium">
                  {paymentMethod}
                </span>
              </div>
              <p className="text-sm text-body-content">
                Payment
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};