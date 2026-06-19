import React from 'react';

export default function InventoryTable({ items = [], onEdit }) {
  return (
    <div className="overflow-x-auto bg-white rounded-xl border border-gray-100 shadow-sm">
      <table className="w-full text-left text-sm text-gray-500">
        <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-700 border-b border-gray-100">
          <tr>
            <th className="px-6 py-4">Title</th>
            <th className="px-6 py-4">Author</th>
            <th className="px-6 py-4">Stock</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-gray-900 font-medium">{item.title}</td>
              <td className="px-6 py-4">{item.author}</td>
              <td className="px-6 py-4">
                <span className={item.stock < 5 ? 'text-red-600 font-medium' : 'text-gray-600'}>{item.stock} units</span>
              </td>
              <td className="px-6 py-4">${item.price.toFixed(2)}</td>
              <td className="px-6 py-4">
                <button onClick={() => onEdit(item.id)} className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}