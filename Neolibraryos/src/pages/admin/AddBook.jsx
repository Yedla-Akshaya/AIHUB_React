import React, { useState } from 'react';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Input from '../../components/ui/Input';

export default function AddBook() {
  const [bookForm, setBookForm] = useState({ title: '', author: '', price: '', stock: '' });

  return (
    <div className="max-w-xl space-y-6">
      <DashboardHeader title="Register Book Asset" description="Inject newly sourced publications into the customer-facing storefront catalog entries." />
      
      <form onSubmit={(e) => e.preventDefault()} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
        <Input label="Publication Title" value={bookForm.title} onChange={(e) => setBookForm({...bookForm, title: e.target.value})} />
        <Input label="Primary Author" value={bookForm.author} onChange={(e) => setBookForm({...bookForm, author: e.target.value})} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Marketplace Price ($)" type="number" value={bookForm.price} onChange={(e) => setBookForm({...bookForm, price: e.target.value})} />
          <Input label="Warehouse Unit Vol" type="number" value={bookForm.stock} onChange={(e) => setBookForm({...bookForm, stock: e.target.value})} />
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
          Commit Asset to Catalog
        </button>
      </form>
    </div>
  );
}