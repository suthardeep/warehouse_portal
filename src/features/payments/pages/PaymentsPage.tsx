import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/base/Button';
import TransactionsTable from '../components/TransactionsTable';

const PaymentsPage: React.FC = () => {
  const navigate = useNavigate();

  const handleDepositCash = () => {
    navigate({ to: '/payments/deposit-cash' });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between bg-white rounded-lg shadow-sm px-6 py-4">
        <h1 className="text-xl font-semibold text-base-content">Payments & Transactions</h1>
        <Button
          variant="filled"
          size="sm"
          onClick={handleDepositCash}
          className="flex items-center gap-2"
        >
        </Button>
      </div>

      {/* Transactions Table */}
      <TransactionsTable />
    </div>
  );
};

export default PaymentsPage;