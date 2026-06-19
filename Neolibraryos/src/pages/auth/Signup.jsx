import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/auth/AuthLayout';
import SignupForm from '../../components/auth/SignupForm';

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = async (formData) => {
    console.log('Account Registration Schema Call:', formData);
    navigate('/login');
  };

  return (
    <AuthLayout title="Create Account" subtitle="Join to start cataloging and selecting items">
      <SignupForm onSubmit={handleSignup} />
      <p className="text-center text-xs text-gray-400 mt-4">
        Already have an profile registry? <a href="/login" className="text-blue-600 font-semibold hover:underline">Log in</a>
      </p>
    </AuthLayout>
  );
}