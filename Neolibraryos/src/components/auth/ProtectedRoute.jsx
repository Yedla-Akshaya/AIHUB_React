import React from 'react';

// Real implementation would consume an Auth Context. 
// This acts as a layout placeholder layout guard.
export default function ProtectedRoute({ children, isAuthenticated, redirectTo = '/login' }) {
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-medium">Redirecting or Access Denied...</p>
      </div>
    );
  }
  return <>{children}</>;
}