import React from 'react';
import { Table } from '@/components/table/Table';
import { ColumnDef } from '@/components/table/table.types';
import { InventoryLog, InventoryLogsProps } from './inventoryDetails';

const InventoryLogs: React.FC<InventoryLogsProps> = ({ data, meta, onPageChange }) => {
  const columns: ColumnDef<InventoryLog>[] = [
    {
      key: "date",
      header: "Date",
      sortable: true
    },
    {
      key: "quantity",
      header: "Quantity"
    }
  ];

  return (
    <div className="space-y-4">
      
      <Table 
        columns={columns} 
        data={data}
        pagination={{
          meta: meta,
          showTotal: true,
          onPageChange: onPageChange ?? (() => {})
        }}
        title='Inventory Logs'
        actions={[]}
        containsAction={false}
      />
    </div>
  );
};

export default InventoryLogs;