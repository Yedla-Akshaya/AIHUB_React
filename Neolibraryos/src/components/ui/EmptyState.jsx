import React from 'react';

export default function EmptyState({ message = 'No data found', description }) {
  return (
    <div className="text-center py-12 px-4">
      <p className="text-lg font-medium text-gray-600">{message}</p>
      {description && <p className="text-sm text-gray-400 mt-1">{description}</p>}
    </div>
  );
}