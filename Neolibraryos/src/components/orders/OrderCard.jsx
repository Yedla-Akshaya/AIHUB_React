import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';

export default function OrderCard({ order }) {
  return (
    <div className="border border-gray-100 rounded-xl bg-white p-5 shadow-sm space-y-4 mb-4">
      <div className="flex items-center justify-between border-b border-gray-50 pb-3">
        <div>
          <p className="text-xs text-gray-400">ORDER PLACED</p>
          <p className="text-sm font-medium text-gray-700">{order.date}</p>
        </div>
        <div>
          <p className="text-xs text-gray-400 text-right">TOTAL</p>
          <p className="text-sm font-bold text-gray-900">${order.total.toFixed(2)}</p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
      <div className="text-sm text-gray-600">ID: <span className="font-mono text-xs text-gray-400">#{order.id}</span></div>
    </div>
  );
}