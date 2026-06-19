import React from 'react';

export default function QuantitySelector({ quantity, onChange }) {
  return (
    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
      <button onClick={() => onChange(Math.max(1, quantity - 1))} className="px-2.5 py-1 text-gray-500 hover:bg-gray-50 font-medium">-</button>
      <span className="px-3 py-1 text-sm text-gray-800 font-medium">{quantity}</span>
      <button onClick={() => onChange(quantity + 1)} className="px-2.5 py-1 text-gray-500 hover:bg-gray-50 font-medium">+</button>
    </div>
  );
}