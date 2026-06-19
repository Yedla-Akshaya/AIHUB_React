import React from 'react';
import OrderCard from '../../components/orders/OrderCard';

export default function Orders() {
  // Mock customer historical data representation
  const userHistory = [
    { id: 'ORD-9021', date: 'May 14, 2026', total: 142.50, status: 'delivered' },
    { id: 'ORD-4402', date: 'May 20, 2026', total: 54.00, status: 'shipped' }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Order Logs</h1>
        <p className="text-sm text-gray-400 mt-0.5">Track shipping pipelines and purchase distributions.</p>
      </div>

      <div>
        {userHistory.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}