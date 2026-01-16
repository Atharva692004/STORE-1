import { useMutation } from '@tanstack/react-query';
import { authService } from '@/services/auth';
import { useAuthStore } from '@/store/auth-store';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
  const router = useRouter();

  // Get auth state from store
  const { user, isAuthenticated, setAuth, logout: storeLogout } = useAuthStore();

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      // Development bypass for testing
      if (credentials.email === 'ADMIN@mail.com' && credentials.password === 'ADMIN123') {
        return {
          user: {
            id: 'dev-admin-1',
            name: 'Dev Admin',
            email: 'ADMIN@mail.com',
            role: 'ADMIN'
          },
          token: 'dev-token-bypass'
        };
      }

      if (credentials.email === 'TEST@mail.com' && credentials.password === 'TEST@123') {
        return {
          user: {
            id: 'dev-customer-1',
            name: 'Test Customer',
            email: 'TEST@mail.com',
            role: 'CUSTOMER'
          },
          token: 'dev-token-customer-bypass'
        };
      }

      // Normal login flow
      return authService.login(credentials);
    },
    onSuccess: (data) => {
      // Save user and token to store
      setAuth(data.user, data.token);

      // Redirect based on role
      if (data.user.role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else {
        router.push('/products');
      }
    }
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      // Save user and token to store
      setAuth(data.user, data.token);

      // Redirect based on role
      if (data.user.role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else {
        router.push('/products');
      }
    }
  });

  // Logout function
  const logout = () => {
    authService.logout();
    storeLogout();
    router.push('/login');
  };

  return {
    user: user,
    isAuthenticated: isAuthenticated,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout: logout,
    isLoading: loginMutation.isPending || registerMutation.isPending,
    error: loginMutation.error || registerMutation.error
  };
};
