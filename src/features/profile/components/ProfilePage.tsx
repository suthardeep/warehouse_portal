import Button from "@/components/base/Button";
import FileUploadField from "@/components/base/FileUploadField";
import { Input } from "@/components/base/Input";
import { useState } from "react";
import  ProfileInfoCard  from "./ProfileInfoCard";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [tempProfileImage, setTempProfileImage] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    firstName: 'Jeel',
    lastName: 'Thumar',
    email: 'jeel@example.com',
    password: 'mySecurePassword123',
    joinedDate: 'Jan 12, 2014',
    size: '1500 Sq. ft.',
    profileImageUrl: 'profile.jpg'
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (files: File[]) => {
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (tempProfileImage) {
      setFormData(prev => ({ ...prev, profileImageUrl: tempProfileImage }));
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfileImage(null);
    setIsEditing(false);
  };

  const displayImage = formData.profileImageUrl;

  return (
    <div className="bg-base-1 min-h-screen">
      <div className="border-b border-secondary-200 px-6 py-4">
        <h1 className="text-xl font-semibold text-base-content">My Profile</h1>
      </div>




      

      <div className="p-6">
        {isEditing ? (
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col sm:flex-row items-start gap-6 sm:gap-8">
              <div className="w-full sm:w-64 flex-shrink-0">
                <p className="mb-2 text-sm font-medium text-base-content">Profile picture</p>
                <FileUploadField
                  allowedFileTypes={["image/*"]}
                  previewHeight="120px"
                  previewWidth="120px"
                  onChange={handleImageUpload}
                    dropzoneClassName="max-h-[16dvh] "               
                 />
              </div>

              <div className="flex-1 w-full self-start">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-base-content">
                      First Name
                    </label>
                    <Input
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-base-content">
                      Last Name
                    </label>
                    <Input
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      placeholder="Enter last name"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-base-content">
                      Email ID
                    </label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter email"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-base-content">
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        placeholder="Enter password"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowPassword(!showPassword)}
                        startIcon={showPassword ? 'Eye' : 'EyeOff'}
                        className="absolute right-2 top-1/2 h-auto -translate-y-1/2 p-1"
                        color="neutral"
                      />
                    </div>
                    <button className="mt-1 text-sm text-secondary-400 hover:text-primary">
                      Want to change password?
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="filled"
                color="primary"
                onClick={handleSave}
                className="bg-primary text-base-1"
              >
                Save Changes
              </Button>
              <Button
                variant="outline"
                color="neutral"
                onClick={handleCancel}
                className="border border-input-border text-base-content"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-4xl px-4 sm:px-0">
            <div className="mb-8 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
              <div className="flex-1 flex flex-col items-center w-full">
                <div className="mb-4 h-36 w-36 overflow-hidden rounded-md bg-success/20">
                  {displayImage ? (
                    <img src={displayImage} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="text-4xl text-success">
                        {formData.firstName[0]}{formData.lastName[0]}
                      </span>
                    </div>
                  )}
                </div>
                <h2 className="mb-1 text-xl font-bold text-base-content">
                  {formData.firstName} {formData.lastName}
                </h2>
                <p className="text-base text-body-content">{formData.email}</p>
              </div>

              <Button
                variant="outline"
                color="primary"
                size="sm"
                onClick={() => setIsEditing(true)}
                className="border border-primary text-primary"
              >
                Edit
              </Button>
            </div>

            {/* Info Cards */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full justify-center items-stretch sm:items-center">
              <div className="flex flex-col sm:flex-row w-full sm:w-auto">
                <ProfileInfoCard
                  label="Joined Since"
                  value={formData.joinedDate}
                  className="sm:border-r border-base-content/20 sm:rounded-r-none rounded-b-none sm:rounded-b-lg"
                />
                <ProfileInfoCard
                  label="Size"
                  value={formData.size}
                  className="sm:rounded-l-none rounded-t-none sm:rounded-t-lg"
                />
              </div>
              
              <ProfileInfoCard
                label="Password"
                value={formData.password}
                type="password"
                showToggle={true}
                isPasswordVisible={showPassword}
                onToggle={() => setShowPassword(!showPassword)}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}