import { ProductInventoryData } from "../pages/details/components/inventoryDetails";




export const inventoryData: InventoryItem[] = [
  {
    id: "i1",
    sku: "238474",
    productName: "OnePlus 7Pro",
    brand: "OnePlus",
    category: "Electronics",
    expiryDate: "Mar 25, 2025",
    qty: 26,
    vendor: "Ollie",
    location: "Zone 2 | Rec 15",
    imageUrl: "https://images.unsplash.com/photo-1510552776732-03e61cf4b144?q=80&auto=format&fit=crop",
  },
  {
    id: "i2",
    sku: "659854",
    productName: "Magic Mouse",
    brand: "Google",
    category: "Electronics",
    expiryDate: "Mar 25, 2025",
    qty: 53,
    vendor: "Max",
    location: "Zone 1 | Rec 09",
    imageUrl: "https://images.unsplash.com/photo-1587202372775-e229f172b7f1?q=80&auto=format&fit=crop",
  },
  {
    id: "i3",
    sku: "854763",
    productName: "Wooden Chair",
    brand: "Insofar",
    category: "Home Decor",
    expiryDate: "Mar 25, 2025",
    qty: 100,
    vendor: "Traci",
    location: "Zone 2 | Rec 15",
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&auto=format&fit=crop",
  },
  {
    id: "i4",
    sku: "652354",
    productName: "Air Jordan",
    brand: "Nike",
    category: "Shoes",
    expiryDate: "Mar 25, 2025",
    qty: 0,
    vendor: "Darren",
    location: "Zone 1 | Rec 09",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&auto=format&fit=crop",
  },
  {
    id: "i5",
    sku: "152456",
    productName: "Nintendo Switch",
    brand: "Nintendo",
    category: "Electronics",
    expiryDate: "Mar 25, 2025",
    qty: 75,
    vendor: "Claudia",
    location: "Zone 2 | Rec 15",
    imageUrl: "https://images.unsplash.com/photo-1580910051074-3eb694886b09?q=80&auto=format&fit=crop",
  },
  {
    id: "i6",
    sku: "152207",
    productName: "Apple Watch",
    brand: "Apple",
    category: "Accessories",
    expiryDate: "Mar 25, 2025",
    qty: 10,
    vendor: "Harold",
    location: "Zone 1 | Rec 09",
    imageUrl: "https://images.unsplash.com/photo-1543165796-5426273eaab3?q=80&auto=format&fit=crop",
  },
  {
    id: "i7",
    sku: "63528",
    productName: "Note 10",
    brand: "Samsung",
    category: "Electronics",
    expiryDate: "Mar 25, 2025",
    qty: 1,
    vendor: "Amanda",
    location: "Zone 1 | Rec 09",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&auto=format&fit=crop",
  },
  {
    id: "i8",
    sku: "32280",
    productName: "Sunglasses",
    brand: "RayBan",
    category: "Accessories",
    expiryDate: "Mar 25, 2025",
    qty: 250,
    vendor: "Stephen",
    location: "Zone 2 | Rec 15",
    imageUrl: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&auto=format&fit=crop",
  },
  {
    id: "i9",
    sku: "478392",
    productName: "Gaming Laptop",
    brand: "Asus",
    category: "Electronics",
    expiryDate: "Mar 25, 2025",
    qty: 5,
    vendor: "Rebecca",
    location: "Zone 1 | Rec 09",
    imageUrl: "https://images.unsplash.com/photo-1588872657840-218e412ee62e?q=80&auto=format&fit=crop",
  },
];







export const dummyProductInventoryData: ProductInventoryData = {
  sku: "#NK-BS-M-US9-BL",
  title: "iPhone 16 Series - Back Case Cover Liquid Air",
  image: "https://i.ibb.co/Hfp5zjjC/073b32f9c068d3c327e6faa5a28604169be92607.png",
  
  color: {
    name: "Rose Titanium",
    hex: "#E8B4A0"
  },
  
  quantityInStock: 20,
  expiryDate: "31/12/2028",
  location: "Zone 2 > Aisle 1 > Bay 12 > Rec 15",
  countryOrigin: "Germany",
  
  logs: [
    { date: "Feb 15, 2025, 10:21", quantity: 654 },
    { date: "Feb 22, 2025, 01:45", quantity: 9009 },
    { date: "Mar 05, 2025, 11:30", quantity: 3498 },
    { date: "Mar 10, 2025, 09:00", quantity: 4823 },
    { date: "Mar 15, 2025, 14:22", quantity: 9876 },
    { date: "Mar 20, 2025, 16:45", quantity: 7832 },
    { date: "Mar 25, 2025, 13:15", quantity: 6453 },
    { date: "Apr 02, 2025, 08:00", quantity: 1284 },
    { date: "Apr 10, 2025, 12:30", quantity: 213 },
    { date: "Apr 15, 2025, 10:15", quantity: 3027 }
  ],

  logsMeta: {
   currentPage: 1,
   totalPages: 3,
   currentRows:1 ,
   hasNextPage: true,
    hasPrevPage: false,
    totalRows: 25,
    pageSize: 10,


  },  
  

}; 
