import React, { useState } from 'react';
import BookGrid from '../../components/books/BookGrid';
import SearchBar from '../../components/books/SearchBar';
import CategoryFilter from '../../components/books/CategoryFilter';
import SortDropdown from '../../components/books/SortDropdown';
import useBooks from '../../hooks/useBooks';
import useCart from '../../hooks/useCart';

export default function Shop() {
  const { books, loading } = useBooks();
  const { addToCart } = useCart();
  
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');

  const categories = ['All', 'Fiction', 'Technology', 'Science', 'Biography', 'History'];

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">The Marketplace</h1>
        <p className="text-sm text-gray-400 mt-0.5">Filter through academic curriculums, narratives, and specialized data resources.</p>
      </div>

      {/* Filter Action Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <SearchBar value={search} onChange={setSearch} />
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {/* Categories Row */}
      <CategoryFilter categories={categories} selectedCategory={category} onSelect={setCategory} />

      {/* Marketplace Catalog Grid */}
      {loading ? (
        <div className="text-center text-gray-400 py-24">Restructuring catalog storefront...</div>
      ) : (
        <BookGrid books={books} onAddToCart={addToCart} />
      )}
    </div>
  );
}