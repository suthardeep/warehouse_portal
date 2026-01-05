import { Transaction, BankDetails } from '../types/payment';

export const dummyTransactions: Transaction[] = [
  {
    id: '1',
    transactionType: 'Debit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 5500,
    status: 'In-approval'
  },
  {
    id: '2',
    transactionType: 'Credit',
    details: 'Submitted to Admin',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'Successful'
  },
  {
    id: '3',
    transactionType: 'Credit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 5500,
    status: 'Successful'
  },
  {
    id: '4',
    transactionType: 'Debit',
    details: 'Submitted to Admin',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'In-approval'
  },
  {
    id: '5',
    transactionType: 'Credit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'Successful'
  },
  {
    id: '6',
    transactionType: 'Credit',
    details: 'Submitted to Admin',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 5500,
    status: 'Successful'
  },
  {
    id: '7',
    transactionType: 'Debit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 5500,
    status: 'In-approval'
  },
  {
    id: '8',
    transactionType: 'Credit',
    details: 'Submitted to Admin',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'Successful'
  },
  {
    id: '9',
    transactionType: 'Debit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 5500,
    status: 'Successful'
  },
  {
    id: '10',
    transactionType: 'Credit',
    details: 'Submitted to Admin',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'In-approval'
  },
  {
    id: '11',
    transactionType: 'Credit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'Delivered'
  },
  {
    id: '12',
    transactionType: 'Credit',
    details: 'Submitted to Admin',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 0,
    status: 'In-approval'
  },
  {
    id: '13',
    transactionType: 'Credit',
    details: 'Cash Collected from Ramesh Patel',
    dateTime: 'Mar 25, 2025, 13:15',
    amount: 5500,
    status: 'In-approval'
  }
];

export const bankDetails: BankDetails = {
  bankName: 'State Bank of India',
  accountNumber: '0000 0000 0000 0000',
  ifscCode: 'SBIABC123'
};