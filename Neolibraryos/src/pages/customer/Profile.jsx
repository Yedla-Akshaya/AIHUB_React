import React from 'react';
import useAuth from '../../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">User Specifications</h2>
      <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
        <div className="flex justify-between"><span className="text-gray-400 font-medium">Identifier Name:</span> <span className="font-semibold text-gray-800">{user?.name || 'Guest User'}</span></div>
        <div className="flex justify-between"><span className="text-gray-400 font-medium">Registered Address:</span> <span className="font-semibold text-gray-800">{user?.email || 'unlinked@domain.com'}</span></div>
        <div className="flex justify-between"><span className="text-gray-400 font-medium">Clearance Designation:</span> <span className="font-semibold text-gray-800 capitalize">{user?.role || 'Visitor'}</span></div>
      </div>
    </div>
  );
}