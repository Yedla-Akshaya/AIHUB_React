import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import useAuth from '../hooks/useAuth';

import Cart from '../pages/customer/Cart';
import Checkout from '../pages/customer/Checkout';
import Orders from '../pages/customer/Orders';

export default function CustomerRoutes() {
  const { user } = useAuth();
  const isCustomer = !!user;

  return (
    <ProtectedRoute isAuthenticated={isCustomer} redirectTo="/login">
      <MainLayout>
        <Routes>
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<Orders />} />
        </Routes>
      </MainLayout>
    </ProtectedRoute>
  );
}