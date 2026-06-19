import React from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../../components/cart/CartItem';
import CartSummary from '../../components/cart/CartSummary';
import EmptyState from '../../components/ui/EmptyState';
import useCart from '../../hooks/useCart';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartSubtotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm max-w-xl mx-auto my-12">
        <EmptyState message="Your active cart workspace is empty" description="Navigate to the marketplace catalog to append choices." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Your Selection</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          {cart.map((item) => (
            <CartItem 
              key={item.id} 
              item={item} 
              onUpdateQuantity={updateQuantity} 
              onRemove={removeFromCart} 
            />
          ))}
        </div>
        <div>
          <CartSummary subtotal={cartSubtotal} onCheckout={() => navigate('/customer/checkout')} />
        </div>
      </div>
    </div>
  );
}