import React from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutForm from '../../components/cart/CheckoutForm';
import useCart from '../../hooks/useCart';
import useOrders from '../../hooks/useOrders';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const navigate = useNavigate();

  const handleProcessOrder = async (shippingDetails) => {
    const orderPayload = {
      items: cart,
      subtotal: cartSubtotal,
      shipping: shippingDetails,
    };
    
    const outcome = await createOrder(orderPayload);
    if (outcome.success) {
      clearCart();
      navigate('/customer/orders');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Secure Settlement Gateway</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2">
          <CheckoutForm onSubmit={handleProcessOrder} />
        </div>
        <div className="bg-gray-100 p-5 rounded-xl border border-gray-200 space-y-4">
          <h4 className="font-bold text-gray-700 text-sm">Totals Validation</h4>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Aggregated Subtotal</span>
            <span className="font-semibold">${cartSubtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}