import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';

// Public view fallbacks
import Home from '../pages/public/Home';
import Shop from '../pages/public/Shop';
import BookPage from '../pages/public/BookPage';

// Subrouting modules
import AdminRoutes from './AdminRoutes';
import CustomerRoutes from './CustomerRoutes';
import Login from '../pages/auth/Login';
import Signup from '../pages/auth/Signup';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Application Paths */}
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/shop" element={<MainLayout><Shop /></MainLayout>} />
        <Route path="/book/:id" element={<MainLayout><BookPage /></MainLayout>} />
        
        {/* Auth Paths */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dynamic Nested Structural Modifiers */}
        <Route path="/customer/*" element={<CustomerRoutes />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </BrowserRouter>
  );
}