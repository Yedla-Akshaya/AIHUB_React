import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400 bg-white">
      &copy; {new Date().getFullYear()} BookStore. All rights reserved.
    </footer>
  );
}