 interface InwardOrder {
  orderId: string;
  inwardReceived: string;  
  noOfProducts: number;
  collectFrom: string;      
  status: "Pickup Assigned" | "Order Received" | "At Warehouse" | "Inspection Completed";
}
