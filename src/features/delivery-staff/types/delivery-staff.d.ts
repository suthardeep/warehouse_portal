interface DeliveryStaff {
  id: string;
  name: string;
  contact: string;
  cashInHand: number;
  deliveries: number;
  since: string;
  status: 'Active' | 'Inactive';
}