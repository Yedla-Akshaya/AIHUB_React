import React from 'react';

export default function BookCard({ book, onAddToCart }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100 p-4 flex flex-col justify-between">
      <div>
        <div className="h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400 text-sm">Image Placeholder</div>
        <h4 className="font-semibold text-gray-800 line-clamp-1">{book?.title || 'Book Title'}</h4>
        <p className="text-xs text-gray-400 mt-0.5">{book?.author || 'Author Name'}</p>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-gray-900">${book?.price?.toFixed(2) || '0.00'}</span>
        <button onClick={() => onAddToCart(book)} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
          Add
        </button>
      </div>
    </div>
  );
}