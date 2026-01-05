import { BaseApiResponse, PaginatedResponse } from "@/types/baseApi";

// Enums
export type ShipmentStatus = "PENDING" | "IN_TRANSIT" | "DELIVERED" | "CANCELLED";
export type DeliveryPartnerType = "BLUE_DART" | "DELHIVERY" | "FEDEX" | "DHL" | "ECOM_EXPRESS"|"CUSTOM"

// Address Interface
export interface Address {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone?: string;
  email?: string;
}

// Shipment Box Interface
export interface ShipmentBox {
  id: string;
  height: number;
  width: number;
  length: number;
  weight: number;
  isFragile: boolean;
}

// Delivery Partner Interface
export interface DeliveryPartner {
  id: string;
  name: string;
  type: DeliveryPartnerType;
  logo?: string;
  price: number;
  currency: string;
  estimatedDays: number;
  isSelected?: boolean;
}

// Delivery Staff Interface (for custom delivery)
export interface DeliveryStaff {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  isAvailable: boolean;
  currentOrders?: number;
}

// Delivery Staff Interface (for custom delivery)
export interface DeliveryStaff {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  isAvailable: boolean;
  currentOrders?: number;
}

// Main Shipment Interface
export interface Shipment {
  id: string;
  trackingNumber: string;
  fromAddress: Address;
  toAddress: Address;
  boxes: ShipmentBox[];
  deliveryPartner: DeliveryPartner;
  status: ShipmentStatus;
  totalWeight: number;
  totalPrice: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
}

// API Payloads
export interface CreateShipmentPayload {
  fromAddress: Address;
  toAddress: Address;
  boxes: Omit<ShipmentBox, 'id'>[];
  deliveryPartnerId: string;
  orderId?: string;
}

export interface UpdateShipmentPayload extends Partial<CreateShipmentPayload> {
  id: string;
  status?: ShipmentStatus;
}

// Query Parameters
export interface GetShipmentsParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: ShipmentStatus;
  deliveryPartner?: DeliveryPartnerType;
}

// API Responses
export interface GetShipmentsResponse extends BaseApiResponse<PaginatedResponse<Shipment>> {}

export interface GetShipmentByIdResponse extends BaseApiResponse<Shipment> {}

export interface CreateShipmentResponse extends BaseApiResponse<Shipment> {}

export interface UpdateShipmentResponse extends BaseApiResponse<Shipment> {}

export interface GetDeliveryPartnersResponse extends BaseApiResponse<DeliveryPartner[]> {}