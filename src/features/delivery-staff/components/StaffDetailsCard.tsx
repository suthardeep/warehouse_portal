import React, { useState } from 'react';
import { cn } from '@/utils/helpers';
import Icon from '@/components/base/Icon';
import DocumentModal from '@/components/base/DocumentModal';

interface StaffDetailsCardProps {
  staffName?: string;
  phoneNumber?: string;
  cashInHand?: number;
  email?: string;
  joinedSince?: string;
  age?: number;
  gender?: string;
  profileImage?: string;
  className?: string;
}

export const StaffDetailsCard: React.FC<StaffDetailsCardProps> = ({
  staffName = "Darmesh Mehta",
  phoneNumber = "+91 9876543210",
  cashInHand = 9240,
  email = "example@mail.com",
  joinedSince = "Jan 12, 2014",
  age = 25,
  gender = "Male",
  profileImage,
  className
}) => {
  const [documentModal, setDocumentModal] = useState<{
    isOpen: boolean;
    document: { name: string; type: "pdf" | "image"; url: string } | null;
  }>({
    isOpen: false,
    document: null,
  });

  const handleDocumentClick = (docType: 'license' | 'idProof') => {
    // Mock document URLs - replace with actual document URLs from props
    const documents = {
      license: {
        name: "Driving License",
        type: "image" as const,
        url: "https://via.placeholder.com/800x600/4F46E5/FFFFFF?text=Driving+License"
      },
      idProof: {
        name: "ID Proof",
        type: "image" as const,
        url: "https://via.placeholder.com/800x600/F59E0B/FFFFFF?text=ID+Proof"
      }
    };

    setDocumentModal({
      isOpen: true,
      document: documents[docType],
    });
  };

  const closeDocumentModal = () => {
    setDocumentModal({
      isOpen: false,
      document: null,
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className={cn("w-full bg-base-1 rounded-lg shadow-sm", className)}>
      <div className="border-b border-base-content/20 px-6 py-4 bg-white">
        <h1 className="text-base font-medium text-base-content">View Staff Details</h1>
      </div>
      
      {/* Staff Info Section */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          {profileImage ? (
            <img 
              src={profileImage} 
              alt={staffName}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-14 h-14 rounded-md bg-neutral/10 flex items-center justify-center">
              <span className="text-base font-medium text-base-content">
                {getInitials(staffName)}
              </span>
            </div>
          )}
          
          <div className="flex flex-col">
            <h2 className="text-base font-medium text-base-content">
              {staffName}
            </h2>
            <p className="text-sm text-body-content">
              {phoneNumber}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 bg-success/10 rounded-md px-2 py-1.5">
            <span className="text-base font-normal text-success">
              ₹ {cashInHand.toLocaleString('en-IN')}
            </span>
            <Icon name='CircleCheck' className='text-success'></Icon>
          </div>
          <p className="text-xs text-body-content font-light">
            Cash in Hand
          </p>
        </div>
      </div>

      {/* Staff Details Grid */}
      <div className="px-6 py-4">
        <div className="flex items-center">
          {/* Email ID */}
          <div className="flex flex-col gap-1 flex-1">
            <p className="text-sm font-normal text-base-content">
              {email}
            </p>
            <p className="text-xs text-body-content">
              Email ID
            </p>
          </div>

          <div className="w-px h-10 bg-base-content/10 mx-4"></div>

          {/* Joined Since */}
          <div className="flex flex-col gap-1 flex-1">
            <p className="text-sm font-normal text-base-content">
              {joinedSince}
            </p>
            <p className="text-xs text-body-content">
              Joined Since
            </p>
          </div>

          <div className="w-px h-10 bg-base-content/10 mx-4"></div>

          {/* Age */}
          <div className="flex flex-col gap-1 flex-1">
            <p className="text-sm font-normal text-base-content">
              {age}
            </p>
            <p className="text-xs text-body-content">
              Age
            </p>
          </div>

          <div className="w-px h-10 bg-base-content/10 mx-4"></div>

          {/* Gender */}
          <div className="flex flex-col gap-1 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-normal text-base-content">
                {gender}
              </p>
              <div className='w-6 h-6 bg-primary/10 flex justify-center items-center rounded-full'>
                <Icon name="Gender" className="w-4 h-4 text-primary" />
              </div>
            </div>
            <p className="text-xs text-body-content">
              Gender
            </p>
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="px-6 py-4">
        <p className="text-sm text-body-content mb-3">ID Proof</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleDocumentClick('license')}
            className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-md text-sm font-medium hover:bg-blue-100 transition-colors cursor-pointer"
          >
            <Icon name="FileText" className="w-4 h-4" />
            Driving License
          </button>
          <button
            onClick={() => handleDocumentClick('idProof')}
            className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 text-orange-600 rounded-md text-sm font-medium hover:bg-orange-100 transition-colors cursor-pointer"
          >
            <Icon name="CreditCard" className="w-4 h-4" />
            ID Proof
          </button>
        </div>
      </div>

      {/* Document Modal */}
      <DocumentModal
        isOpen={documentModal.isOpen}
        onClose={closeDocumentModal}
        document={documentModal.document}
      />
    </div>
  );
};

export default StaffDetailsCard;