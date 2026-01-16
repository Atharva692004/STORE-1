'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth-store';
import api from '@/services/api';

export function AuthProvider({ children }) {
  const { token, setAuth, logout } = useAuthStore();

  useEffect(() => {
    // Verify token on app load
    const verifyAuth = async () => {
      if (token) {
        try {
          const response = await api.get('/auth/me');
          // Update user data if token is valid
          setAuth(response.data.user, token);
        } catch (error) {
          // Token is invalid, logout
          console.error('Token verification failed:', error);
          logout();
        }
      }
    };

    verifyAuth();
  }, []); // Only run once on mount

  return <>{children}</>;
}
