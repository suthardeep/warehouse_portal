import apiService from "@/api/apiService";
import { apiPaths } from "@/api/apiPaths";
import { MediaFileParams, UploadMediaProps, FolderSearchParams } from "../types/media.api";
import { MediaItem, PaginatedResponse } from "../types/media.types";

export const fetchFolders = (params: FolderSearchParams) => {
  return apiService({
    method: "GET",
    endpoint: apiPaths.media.vendorFolders,
    params: {
      search: params.search || '',
      page: params.page || 1,
      pageSize: params.limit || 20,
    }
  }) as Promise<PaginatedResponse<string>>;
};

export const fetchFiles = (params: MediaFileParams) => {
  return apiService({
    method: "GET",
    endpoint: apiPaths.media.vendorList,
    params: {
      search: params.search || '',
      page: params.page || 1,
      pageSize: params.limit || 20,
      group: params.group,
    },
  }) as Promise<PaginatedResponse<MediaItem>>;
};

export const uploadFiles = (data: UploadMediaProps) => {
  const formData = new FormData();

  data.files.forEach((item) => {
    formData.append(`files`, item);
  });

  formData.append(`uploader`, "warehouse");
  formData.append(`platformType`, "warehouse");
  formData.append(`group`, data.group);

  return apiService({
    method: "POST",
    endpoint: apiPaths.media.bulkUpload,
    headers: {
      "Content-type": "multipart/form-data",
    },
    data: formData,
  });
};