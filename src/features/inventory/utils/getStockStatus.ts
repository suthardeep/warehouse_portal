import { IconName } from "demaze-ui-lib";
import { StockBadgeConfig, StockStatus } from "../pages/details/components/inventoryDetails";

export const getStockStatus = (quantity: number): StockStatus => {
  if (quantity === 0) return "out";
  if (quantity <= 50) return "low";
  if (quantity <= 200) return "medium";
  return "high";
};

export const getStockBadge = (quantity: number): StockBadgeConfig => {
  const status = getStockStatus(quantity);
  
  const configs: Record<StockStatus, StockBadgeConfig> = {
    out: { text: "Out of Stock", variant: "error", icon: "AlertCircle" as IconName },
    low: { text: "Low Stock", variant: "warning", icon: "AlertTriangle" as IconName },
    medium: { text: "Medium Stock", variant: "info", icon: "Info" as IconName },
    high: { text: "In Stock", variant: "success", icon: "CheckCircle" as IconName }
  };
  
  return configs[status];
};