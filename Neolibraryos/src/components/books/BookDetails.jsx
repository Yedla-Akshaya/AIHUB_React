import React from 'react';

export default function BookDetails({ book, onAddToCart }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
      <div className="h-96 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">Main Book Image</div>
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{book?.title}</h2>
          <p className="text-lg text-gray-500 mt-1">by {book?.author}</p>
          <p className="text-2xl font-bold text-blue-600 mt-4">${book?.price?.toFixed(2)}</p>
          <p className="text-gray-600 mt-6 leading-relaxed">{book?.description || 'No description available for this book.'}</p>
        </div>
        <button onClick={() => onAddToCart(book)} className="w-full md:w-auto mt-8 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
}