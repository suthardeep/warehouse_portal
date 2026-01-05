import React, { useState } from "react";
import { MediaPicker } from "@/components/media-picker/MediaPicker";
import { Input } from "@/components/base/Input";
import Dropdown from "@/components/base/Dropdown";
import { cn } from "@/utils/helpers";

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

interface CreateDeliveryStaffFormProps {
  onFormChange?: (data: CreateDeliveryStaffFormData) => void;
  initialData?: Partial<CreateDeliveryStaffFormData>;
  className?: string;
  title?: string;
}

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];

export const CreateDeliveryStaffForm: React.FC<CreateDeliveryStaffFormProps> = ({
  onFormChange,
  initialData,
  className,
  title = "Create New Account",
}) => {
  const [formData, setFormData] = useState<CreateDeliveryStaffFormData>({
    profileImageUrl: initialData?.profileImageUrl || "",
    name: initialData?.name || "",
    age: initialData?.age || "",
    email: initialData?.email || "",
    mobile: initialData?.mobile || "",
    gender: initialData?.gender || "",
    password: initialData?.password || "",
    drivingLicense: initialData?.drivingLicense || "",
    idProof: initialData?.idProof || "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CreateDeliveryStaffFormData, string>>>({});

  const handleChange = (field: keyof CreateDeliveryStaffFormData, value: any) => {
    const newFormData = { ...formData, [field]: value };
    setFormData(newFormData);
    
    // Clear existing error for this field
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }

    // Notify parent component of form changes
    onFormChange?.(newFormData);
  };

  return (
    <div className={cn("bg-base-1 shadow-lg rounded-lg", className)}>
      {/* Header */}
      <div className="px-6 py-5 border-b border-body-content/35">
        <h2 className="text-base font-medium text-base-content">{title}</h2>
      </div>

      {/* Form Content */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Left Column - Profile Picture */}
          <div>
            <MediaPicker
              label="Profile picture"
              value={formData.profileImageUrl ? [{
                id: 'current',
                s3Url: formData.profileImageUrl
              }] : []}
              ids={formData.profileImageUrl ? 'current' : ''}
              urls={formData.profileImageUrl || ''}
              onChange={(items) => {
                const url = items.length > 0 ? items[0].s3Url : '';
                handleChange("profileImageUrl", url);
              }}
              maxFiles={1}
              orientation="grid"
              gridConfig={{
                cols: 1,
                gap: "gap-0",
              }}
              itemSizeConfig={{
                aspectRatio: "square",
                width: "w-[280px]",
                height: "h-[200px]",
              }}
              sizeConfig={{
                width: "w-full",
                maxWidth: "max-w-[280px]",
              }}
              iconConfig={{
                size: "lg",
              }}
              textConfig={{
                size: "sm",
                show: true,
              }}
              required={true}
              error={errors.profileImageUrl}
            />
          </div>

          {/* Right Column - Form Fields */}
          <div className="space-y-6">
            {/* Name & Age */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Jeel"
                required
                error={errors.name}
              />

              <Input
                label="Age"
                type="number"
                value={formData.age}
                onChange={(e) => handleChange("age", e.target.value)}
                placeholder="22"
                required
                error={errors.age}
              />
            </div>

            {/* Email & Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email ID"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="jeel@example.commaiy"
                required
                error={errors.email}
              />

              <Input
                label="Mobile Number"
                type="tel"
                value={formData.mobile}
                onChange={(e) => handleChange("mobile", e.target.value)}
                placeholder="+91 88989 89898"
                required
                error={errors.mobile}
              />
            </div>

            {/* Gender & Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Dropdown
                label="Gender"
                value={formData.gender}
                onChange={(value) => handleChange("gender", value)}
                options={genderOptions}
                placeholder="Male"
                required
                error={errors.gender}
                fullWidth
              />

              <Input
                label="Password"
                type="password"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
                placeholder="Enter password"
                togglePassword
                required
                error={errors.password}
              />
            </div>
          </div>
        </div>

        {/* Document Upload Section */}
        <div className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Driving License */}
            <div>
              <MediaPicker
                label="Driving License"
                value={formData.drivingLicense ? [{
                  id: 'driving-license',
                  s3Url: formData.drivingLicense
                }] : []}
                ids={formData.drivingLicense ? 'driving-license' : ''}
                urls={formData.drivingLicense || ''}
                onChange={(items) => {
                  const url = items.length > 0 ? items[0].s3Url : '';
                  handleChange("drivingLicense", url);
                }}
                maxFiles={1}
                orientation="grid"
                gridConfig={{
                  cols: 1,
                  gap: "gap-0",
                }}
                itemSizeConfig={{
                  aspectRatio: "landscape",
                  width: "w-full",
                  height: "h-[120px]",
                }}
                sizeConfig={{
                  width: "w-full",
                }}
                iconConfig={{
                  size: "md",
                }}
                textConfig={{
                  size: "sm",
                  show: true,
                }}
                required={true}
                error={errors.drivingLicense}
              />
            </div>

            {/* ID Proof */}
            <div>
              <MediaPicker
                label="ID Proof"
                value={formData.idProof ? [{
                  id: 'id-proof',
                  s3Url: formData.idProof
                }] : []}
                ids={formData.idProof ? 'id-proof' : ''}
                urls={formData.idProof || ''}
                onChange={(items) => {
                  const url = items.length > 0 ? items[0].s3Url : '';
                  handleChange("idProof", url);
                }}
                maxFiles={1}
                orientation="grid"
                gridConfig={{
                  cols: 1,
                  gap: "gap-0",
                }}
                itemSizeConfig={{
                  aspectRatio: "landscape",
                  width: "w-full",
                  height: "h-[120px]",
                }}
                sizeConfig={{
                  width: "w-full",
                }}
                iconConfig={{
                  size: "md",
                }}
                textConfig={{
                  size: "sm",
                  show: true,
                }}
                required={false}
                error={errors.idProof}

                required={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateDeliveryStaffForm;