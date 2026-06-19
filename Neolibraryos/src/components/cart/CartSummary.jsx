import React from 'react';

export default function CartSummary({ subtotal, shipping = 0, onCheckout }) {
  const total = subtotal + shipping;
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
      <h4 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Order Summary</h4>
      <div className="flex flex-col gap-3 mt-4 text-sm text-gray-600">
        <div className="flex justify-between"><span>Subtotal</span><span className="font-medium">${subtotal.toFixed(2)}</span></div>
        <div className="flex justify-between"><span>Shipping</span><span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
        <div className="flex justify-between text-base font-bold text-gray-800 border-t border-gray-100 pt-3 mt-1">
          <span>Total</span><span>${total.toFixed(2)}</span>
        </div>
      </div>
      <button onClick={onCheckout} className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
        Proceed to Checkout
      </button>
    </div>
  );
}