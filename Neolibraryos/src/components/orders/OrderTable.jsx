import React from 'react';
import OrderStatusBadge from './OrderStatusBadge';

export default function OrderTable({ orders = [], onAction }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-gray-100 shadow-sm">
      <table className="w-full border-collapse text-left text-sm text-gray-500">
        <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-700 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4">Order ID</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Total</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-mono text-xs">#{order.id}</td>
              <td className="px-6 py-4 text-gray-900 font-medium">{order.customer}</td>
              <td className="px-6 py-4">${order.total.toFixed(2)}</td>
              <td className="px-6 py-4"><OrderStatusBadge status={order.status} /></td>
              <td className="px-6 py-4">
                <button onClick={() => onAction(order.id)} className="text-blue-600 hover:text-blue-800 font-medium">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}