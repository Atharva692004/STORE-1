'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/auth-store';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    // Check if user is admin
    if (user && user.role !== 'ADMIN') {
      alert('Access denied. Admin only.');
      router.push('/products');
      return;
    }
  }, [isAuthenticated, user, router]);

  // Show loading while checking auth
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  // Only render children if user is admin
  if (user.role !== 'ADMIN') {
    return null;
  }

  return <>{children}</>;
}
