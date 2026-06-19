import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import useAuth from '../hooks/useAuth';

import Dashboard from '../pages/admin/Dashboard';
import Inventory from '../pages/admin/Inventory';
import AddBook from '../pages/admin/AddBook';

export default function AdminRoutes() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  return (
    <ProtectedRoute isAuthenticated={isAdmin} redirectTo="/login">
      <DashboardLayout>
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="add-book" element={<AddBook />} />
        </Routes>
      </DashboardLayout>
    </ProtectedRoute>
  );
}