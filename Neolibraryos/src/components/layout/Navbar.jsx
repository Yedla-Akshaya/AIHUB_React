import React from 'react';

export default function Navbar() {
  return (
    <nav className="h-16 border-b border-gray-100 px-6 flex items-center justify-between bg-white sticky top-0 z-40">
      <div className="text-xl font-bold tracking-tight text-blue-600">BookStore</div>
      <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
        <a href="/" className="hover:text-blue-600">Home</a>
        <a href="/shop" className="hover:text-blue-600">Shop</a>
        <a href="/cart" className="hover:text-blue-600">Cart</a>
      </div>
    </nav>
  );
}