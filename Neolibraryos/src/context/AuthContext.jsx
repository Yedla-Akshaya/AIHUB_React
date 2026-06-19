import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulated authentication check on initialization
    const checkSession = async () => {
      try {
        // Replace with real Supabase or API call later
        setUser(null); 
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  const login = async (email, password) => {
    // Implement login functionality
    setUser({ email, role: 'customer', name: 'Jane Doe' });
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}