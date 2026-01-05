import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { toast } from '@/components/toast/Sonner';
import { Button } from '@/components/base/Button';
import CreateDeliveryStaffForm from '../components/CreateDeliveryStaffForm';

interface CreateDeliveryStaffFormData {
  profileImageUrl: string;
  name: string;
  age: string;
  email: string;
  mobile: string;
  gender: string;
  password: string;
  drivingLicense: string;
  idProof: string;
}

const CreateDeliveryStaffPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreateDeliveryStaffFormData | null>(null);

  const handleFormChange = (data: CreateDeliveryStaffFormData) => {
    setFormData(data);
  };

  const handleSubmit = async () => {
    if (!formData) return;
    
    console.log('🚀 Form submitted with data:', formData);
    
    try {
      // TODO: Replace with actual API call
      // const result = await createDeliveryStaffMutation.mutateAsync(formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(`Delivery staff '${formData.name}' created successfully!`);
      
      // Navigate back to delivery staff list
      navigate({ to: '/delivery-staff', replace: true });
    } catch (error) {
      const errorMessage = (error as { message?: string })?.message || "Failed to create delivery staff.";
      console.error('💥 Error creating delivery staff:', error);
      toast.error(errorMessage);
    }
  };

  const handleCancel = () => {
    navigate({ to: '/delivery-staff', replace: true });
  };

  return (
    <div className="flex flex-col min-h-full">
      <div className="flex-1">
        <CreateDeliveryStaffForm
          title="Create New Account"
          onFormChange={handleFormChange}
        />
      </div>

      {/* Footer Buttons - Pushed to bottom */}
      <div className="mt-8  px-6 py-4 rounded-lg flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={handleCancel}>
          Cancel
        </Button>
        <Button type="button" variant="filled" onClick={handleSubmit}>
          Create
        </Button>
      </div>
    </div>
  );
};

export default CreateDeliveryStaffPage;