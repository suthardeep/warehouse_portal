export interface Transaction {
  id: string;
  transactionType: 'Debit' | 'Credit';
  details: string;
  dateTime: string;
  amount: number;
  status: 'In-approval' | 'Successful' | 'Delivered';
}

export interface BankDetails {
  bankName: string;
  accountNumber: string;
  ifscCode: string;
}

export interface DepositCashData {
  amount: number;
  transactionId: string;
  depositDate: string;
  weight: number;
  receiptFile?: File;
}