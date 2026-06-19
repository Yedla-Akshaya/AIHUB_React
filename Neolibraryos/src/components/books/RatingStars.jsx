import React from 'react';

export default function RatingStars({ rating = 0 }) {
  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className="text-lg">
          {star <= rating ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}