import { PaginationMeta } from "@/types/baseApi";

const deliveredOrders: DeliveredOrder[] = [
  {
    orderId: "DEL-2001",
    deliveredDate: "2025-02-10",
    deliveredBy: "BlueDart",
    delieveredStaff: "Ramesh Kumar",
    collectedCash: "₹1,250",
    status: "Delivered"
  },
  {
    orderId: "DEL-2002",
    deliveredDate: "2025-02-11",
    deliveredBy: "Delhivery",
    delieveredStaff: "Amit Sharma",
    collectedCash: "₹980",
    status: "Delivered"
  },
  {
    orderId: "DEL-2003",
    deliveredDate: "2025-02-09",
    deliveredBy: "ShadowFax",
    delieveredStaff: "Sanjay Patel",
    collectedCash: "₹2,340",
    status: "Delivered"
  },
  {
    orderId: "DEL-2004",
    deliveredDate: "2025-02-12",
    deliveredBy: "XpressBees",
    delieveredStaff: "Karan Singh",
    collectedCash: "₹1,780",
    status: "Delivered"
  },
  {
    orderId: "DEL-2005",
    deliveredDate: "2025-02-13",
    deliveredBy: "Ecom Express",
    delieveredStaff: "Mukesh Rawat",
    collectedCash: "₹3,120",
    status: "Delivered"
  },
  {
    orderId: "DEL-2006",
    deliveredDate: "2025-02-14",
    deliveredBy: "Delhivery",
    delieveredStaff: "Prakash Meena",
    collectedCash: "₹850",
    status: "Delivered"
  },
  {
    orderId: "DEL-2007",
    deliveredDate: "2025-02-08",
    deliveredBy: "BlueDart",
    delieveredStaff: "Rahul Verma",
    collectedCash: "₹2,050",
    status: "Delivered"
  },
  {
    orderId: "DEL-2008",
    deliveredDate: "2025-02-07",
    deliveredBy: "ShadowFax",
    delieveredStaff: "Harish Gupta",
    collectedCash: "₹1,540",
    status: "Delivered"
  },
  {
    orderId: "DEL-2009",
    deliveredDate: "2025-02-15",
    deliveredBy: "XpressBees",
    delieveredStaff: "Deepak Yadav",
    collectedCash: "₹3,500",
    status: "Delivered"
  },
  {
    orderId: "DEL-2010",
    deliveredDate: "2025-02-10",
    deliveredBy: "Ecom Express",
    delieveredStaff: "Suresh Chauhan",
    collectedCash: "₹1,620",
    status: "Delivered"
  }
];




export const pagination : PaginationMeta={
  hasNextPage: false,
  hasPrevPage: false,
  currentPage: 1,
  totalPages: 1,
  totalRows: 8,
  pageSize: 8,
  currentRows: 0
}

export default deliveredOrders;
