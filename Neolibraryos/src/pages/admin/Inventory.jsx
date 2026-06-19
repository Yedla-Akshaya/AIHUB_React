import React from 'react';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import InventoryTable from '../../components/dashboard/InventoryTable';

export default function Inventory() {
  // Mock tracking warehouse objects
  const warehouseStock = [
    { id: '1', title: 'Linear Algebra Frameworks', author: 'Gilbert S.', stock: 14, price: 65.00 },
    { id: '2', title: 'Discrete Math Structuring', author: 'Kenneth R.', stock: 3, price: 92.50 }
  ];

  return (
    <div className="space-y-6">
      <DashboardHeader title="Item Registry Management" description="Edit textbook variants, modify price scales, and control active stock allocations.">
        <a href="/admin/add-book" className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
          Register New Book Entity
        </a>
      </DashboardHeader>

      <InventoryTable items={warehouseStock} onEdit={(id) => console.log('Modifying asset:', id)} />
    </div>
  );
}