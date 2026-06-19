import React from 'react';
import { useParams } from 'react-router-dom';
import BookDetails from '../../components/books/BookDetails';
import useBooks from '../../hooks/useBooks';
import useCart from '../../hooks/useCart';

export default function BookPage() {
  const { id } = useParams();
  const { books, loading } = useBooks();
  const { addToCart } = useCart();

  // Find target computational book item
  const selectedBook = books?.find((b) => b.id === id) || {
    id: id,
    title: 'Sample Core Technical Textbook',
    author: 'Dr. Expert Scholar',
    price: 89.99,
    description: 'An foundational exploration mapping complex data paradigms, linear mapping sequences, and functional implementation protocols.',
  };

  if (loading) {
    return <div className="text-center text-gray-400 py-24">Assembling book specifications...</div>;
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
      <BookDetails book={selectedBook} onAddToCart={addToCart} />
    </div>
  );
}