import React, { useState } from 'react';
import Input from '../ui/Input';

export default function SignupForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="space-y-4">
      <Input label="Name" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} placeholder="John Doe" />
      <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="name@example.com" />
      <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} placeholder="••••••••" />
      <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors mt-2">Create Account</button>
    </form>
  );
}