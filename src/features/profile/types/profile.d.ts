export interface WarehouseProfileData {
  id: string;
  email: string;
  fullName: string;
  role: string;
  warehouseId: string;
  warehouse: {
    id: string;
    name: string;
    code: string;
  };
  profileImageUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WarehouseProfileResponse {
  statusCode: number;
  message: string;
  data: WarehouseProfileData;
}