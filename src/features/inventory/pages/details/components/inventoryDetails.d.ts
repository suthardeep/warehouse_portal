import { IconName } from "@/components/base/Icon";
import { PaginationMeta } from "@/types/baseApi";



export interface DetailField {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  badge?: {
    text: string;
    variant?: "info" | "warning" | "error" | "success";
    icon?: IconName;
  };
}

export interface ActionButton {
  label: string;
  onClick: () => void;
  variant?: "filled" | "outline";
  color?: "primary" | "secondary" | "error";
  icon?: IconName;
}

export interface ProductDetailCardProps {
  sku?: string;
  title: string;
  image?: string;
  
  fields: DetailField[];
  
  actions?: ActionButton[];
  
  className?: string;
  imageClassName?: string;
  fieldsPerRow?: 2 | 3 | 4; 
}


export interface InventoryLog {
  date: string;
  quantity: number;
}

export interface InventoryLogsProps {
  data: InventoryLog[];
  meta: PaginationMeta;
  onPageChange?: (page: number) => void;
}



export interface ProductInventoryData {
  sku: string;
  title: string;
  image: string;
  
  color: {
    name: string;
    hex?: string;
  };
  quantityInStock: number;
  expiryDate: string;
  location: string;
  countryOrigin: string;
  
  logs: InventoryLog[];
  logsMeta: PaginationMeta;
}


export type StockStatus = "low" | "medium" | "high" | "out";

export interface StockBadgeConfig {
  text: string;
  variant: "info" | "warning" | "error" | "success";
  icon?: IconName;
}