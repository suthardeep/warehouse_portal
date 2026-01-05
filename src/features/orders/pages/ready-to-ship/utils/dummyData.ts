interface ReadyToShipOrder {
  sku: string;
  customerName: string;
  receivedDate: string;
  paymentType: string;
  location: string;
  amount: string;
}

const readyToShipOrders: ReadyToShipOrder[] = [
  {
    sku: "10032441",
    customerName: "Acme Corp",
    receivedDate: "2025-02-10",
    paymentType: "Pre-Paid",
    location: "Aisle 3 - Shelf B",
    amount: "₹12,500"
  },
  {
    sku: "10055672",
    customerName: "Nova Trading Co.",
    receivedDate: "2025-02-06",
    paymentType: "COD",
    location: "Aisle 2 - Shelf F",
    amount: "₹8,900"
  },
  {
    sku: "10099231",
    customerName: "Vertex Hardware",
    receivedDate: "2025-02-13",
    paymentType: "Pre-Paid",
    location: "Zone B - Bay 1",
    amount: "₹27,300"
  },
  {
    sku: "10077812",
    customerName: "Fusion Retailers",
    receivedDate: "2025-02-05",
    paymentType: "COD",
    location: "Aisle 5 - Shelf C",
    amount: "₹3,650"
  },
  {
    sku: "10023981",
    customerName: "Quantum Distributors",
    receivedDate: "2025-02-14",
    paymentType: "Pre-Paid",
    location: "Zone D - Bay 4",
    amount: "₹52,000"
  },
  {
    sku: "10067892",
    customerName: "IronGate Supplies",
    receivedDate: "2025-02-07",
    paymentType: "COD",
    location: "Aisle 6 - Shelf A",
    amount: "₹14,800"
  },
  {
    sku: "10098734",
    customerName: "Silverline Marketplace",
    receivedDate: "2025-02-13",
    paymentType: "Pre-Paid",
    location: "Zone A - Bay 8",
    amount: "₹33,900"
  },
  {
    sku: "10044390",
    customerName: "PrimeEdge Ventures",
    receivedDate: "2025-02-02",
    paymentType: "Pre-Paid",
    location: "Aisle 7 - Shelf D",
    amount: "₹6,200"
  },
  {
    sku: "10033123",
    customerName: "GreenNest Organics",
    receivedDate: "2025-02-15",
    paymentType: "COD",
    location: "Zone C - Bay 3",
    amount: "₹19,700"
  },
  {
    sku: "10087654",
    customerName: "Alpha Importers",
    receivedDate: "2025-02-12",
    paymentType: "Pre-Paid",
    location: "Aisle 2 - Shelf A",
    amount: "₹12,300"
  }
];

export default readyToShipOrders;
export type { ReadyToShipOrder };
