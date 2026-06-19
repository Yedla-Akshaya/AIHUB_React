import React from 'react';
import Input from '../../components/ui/Input';

export default function Contact() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6 my-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Get in touch</h1>
        <p className="text-sm text-gray-400 mt-0.5">Need help with institutional licensing or system deployment updates?</p>
      </div>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <Input label="Name" placeholder="Your Name" />
        <Input label="Email Address" type="email" placeholder="you@domain.com" />
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Message Context</label>
          <textarea rows="4" className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="Describe requirements..."></textarea>
        </div>
        <button className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-xl hover:bg-blue-700 transition-colors">Dispatch Message</button>
      </form>
    </div>
  );
}