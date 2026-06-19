import React from 'react';
import QuantitySelector from './QuantitySelector';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 py-4 bg-white px-4 rounded-xl shadow-sm mb-3">
      <div className="flex items-center gap-4">
        <div className="w-16 h-20 bg-gray-50 rounded-lg flex items-center justify-center text-xs text-gray-400">Cover</div>
        <div>
          <h5 className="font-semibold text-gray-800 text-sm">{item.title}</h5>
          <p className="text-xs text-gray-400 mt-0.5">${item.price.toFixed(2)}</p>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <QuantitySelector quantity={item.quantity} onChange={(qty) => onUpdateQuantity(item.id, qty)} />
        <button onClick={() => onRemove(item.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
      </div>
    </div>
  );
}