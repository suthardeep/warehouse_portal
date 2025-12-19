interface DeliveredOrder{

    orderId:string ,
    deliveredDate:string 
    deliveredBy:string ,
    delieveredStaff:string ,
    collectedCash:string ,
    status:string

}



interface InProgressOrder{
    orderId:string ,
    custorName:string 
    orderReceived:string ,
    lastUpdate:string ,
    deliveredBy:string ,
    status:string

}



 interface InwardOrder {
  orderId: string;
  inwardReceived: string;  
  noOfProducts: number;
  collectFrom: string;      
  status: "Pickup Assigned" | "Order Received" | "At Warehouse" | "Inspection Completed";
}



interface ReadyToShipOrder{
    sku:string ,
    customerName:string ,
    receivedDate:string ,
    paymentType:string ,
    location:string ,
    amount:string



}



interface OrderInfoCardProps {
  customerName: string;
  phoneNumber: string;
  address: string;
  orderId: string;
  totalProducts: number;
  receivedOn: string;
  payment: number;
  paymentMethod: string;
  className?: string;
}




