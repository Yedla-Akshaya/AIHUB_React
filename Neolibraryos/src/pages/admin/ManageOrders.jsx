import React from 'react';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import OrderTable from '../../components/orders/OrderTable';

export default function ManageOrders() {
  const activeTransactions = [
    { id: '90021', customer: 'Alice Vance', total: 65.00, status: 'pending' },
    { id: '82231', customer: 'Bob Miller', total: 120.00, status: 'shipped' }
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader title="Fulfillment Center Logistics" description="Update status metrics as packages step from verification to transit streams." />
      <OrderTable orders={activeTransactions} onAction={(id) => console.log('Viewing order matrix:', id)} />
    </div>
  );
}