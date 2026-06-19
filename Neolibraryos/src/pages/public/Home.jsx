import React from 'react';
import BookGrid from '../../components/books/BookGrid';
import useBooks from '../../hooks/useBooks';
import useCart from '../../hooks/useCart';

export default function Home() {
  const { books, loading } = useBooks();
  const { addToCart } = useCart();

  // Slice a few featured items for the landing page showcase
  const featuredBooks = books?.slice(0, 4) || [];

  return (
    <div className="space-y-12">
      {/* Hero Banner Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-4 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-black text-gray-950 tracking-tight leading-tight">
            Discover Your Next <span className="text-blue-600">Great Read</span>
          </h1>
          <p className="text-gray-600 font-medium">
            Explore thousands of books ranging from complex computational theory to literary classics, delivered straight to your door.
          </p>
          <div className="pt-2">
            <a href="/shop" className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md shadow-blue-200 hover:bg-blue-700 transition-colors">
              Browse Store
            </a>
          </div>
        </div>
        <div className="hidden md:flex w-72 h-48 bg-white rounded-xl shadow-sm border border-gray-100 items-center justify-center text-gray-300 font-bold">
          Feature Banner Graphics
        </div>
      </section>

      {/* Featured Books Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Featured Additions</h2>
            <p className="text-sm text-gray-400 mt-0.5">Handpicked literature curated by our staff this week</p>
          </div>
          <a href="/shop" className="text-sm font-semibold text-blue-600 hover:text-blue-700">View All →</a>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">Loading spotlight items...</div>
        ) : (
          <BookGrid books={featuredBooks} onAddToCart={addToCart} />
        )}
      </section>
    </div>
  );
}