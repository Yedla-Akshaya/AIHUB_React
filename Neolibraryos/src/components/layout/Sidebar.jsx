import React from 'react';

export default function Sidebar() {
  return (
    <aside className="w-64 h-[calc(100vh-4rem)] border-r border-gray-100 p-4 bg-white hidden md:block">
      <div className="flex flex-col gap-2">
        <a href="/admin/dashboard" className="px-4 py-2.5 rounded-lg bg-blue-50 text-blue-600 font-medium">Dashboard</a>
        <a href="/admin/inventory" className="px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50">Inventory</a>
        <a href="/admin/orders" className="px-4 py-2.5 rounded-lg text-gray-600 hover:bg-gray-50">Manage Orders</a>
      </div>
    </aside>
  );
}