import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout';
import LoginForm from '../../components/auth/LoginForm';
import useAuth from '../../hooks/useAuth';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    await login(credentials.email, credentials.password);
    navigate('/');
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Log in to manage your digital library items">
      <LoginForm onSubmit={handleLogin} />
      <p className="text-center text-xs text-gray-400 mt-4">
        Don't have an account? <a href="/signup" className="text-blue-600 font-semibold hover:underline">Sign up</a>
      </p>
    </AuthLayout>
  );
}