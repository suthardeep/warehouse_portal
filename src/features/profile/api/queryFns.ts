import apiService from "@/api/apiService";
import { WarehouseProfileResponse } from "../types/profile";

export const getProfile = (): Promise<WarehouseProfileResponse> => {
  return apiService({
    method: "GET",
    endpoint: "warehouse/auth/profile",
  });
};