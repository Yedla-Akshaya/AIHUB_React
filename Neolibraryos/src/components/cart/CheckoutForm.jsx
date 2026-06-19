import React, { useState } from 'react';
import Input from '../ui/Input';

export default function CheckoutForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', zip: '' });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="space-y-4 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <h4 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Shipping Details</h4>
      <Input label="Full Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="John Doe" />
      <Input label="Email Address" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="john@example.com" />
      <Input label="Shipping Address" value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} placeholder="123 Main St" />
      <Input label="ZIP / Postal Code" value={form.zip} onChange={(e) => setForm({...form, zip: e.target.value})} placeholder="10001" />
      <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors mt-2">Place Order</button>
    </form>
  );
}