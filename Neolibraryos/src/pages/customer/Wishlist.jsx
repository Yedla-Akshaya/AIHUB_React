import React from 'react';

export default function Wishlist() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold text-gray-900">Saved Items</h1>
      <p className="text-gray-400 text-sm">Books you intend to purchase or review later.</p>
      <div className="bg-white rounded-xl border border-gray-100 p-8 text-center text-gray-500 font-medium">
        No books currently earmarked in your personal logs.
      </div>
    </div>
  );
}