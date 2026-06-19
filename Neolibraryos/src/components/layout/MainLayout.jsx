import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-300">
      
      {/* Frameless, minimalistic floating navigation bar header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md px-8 py-4 flex items-center justify-between border-b border-gray-100/50 dark:border-gray-900/50">
        <div className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
          NeoLibrary
        </div>
        
        <nav className="flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="text-gray-500 hover:text-blue-600 transition-colors">Home</Link>
          <Link to="/shop" className="text-gray-500 hover:text-blue-600 transition-colors">Catalog</Link>
        </nav>
      </header>

      {/* Main viewport area where your active sub-routes display within spacious layouts */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-8">
        <Outlet />
      </main>

      {/* Borderless basic footer accent */}
      <footer className="py-8 text-center text-xs text-gray-400 dark:text-gray-600 tracking-wide mt-auto">
        &copy; {new Date().getFullYear()} NeoLibrary. All rights reserved.
      </footer>
    </div>
  );
}