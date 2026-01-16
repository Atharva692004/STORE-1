import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Create auth store using zustand with persistence
export const useAuthStore = create(
  persist(
    (set) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
      
      // Set user and token after login/register
      setAuth: (user, token) => {
        // Update state
        set({ 
          user: user, 
          token: token, 
          isAuthenticated: true 
        });
      },
      
      // Clear user data on logout
      logout: () => {
        // Reset state
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false 
        });
      },
      
      // Update user data
      setUser: (user) => {
        set({ user });
      }
    }),
    {
      name: 'auth-storage', // localStorage key
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      }
    }
  )
);
