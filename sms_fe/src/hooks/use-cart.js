import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartService } from '@/services/cart';
import { useCartStore } from '@/store/cart-store';
import { useAuthStore } from '@/store/auth-store';

export const useCart = () => {
  const { setCart } = useCartStore();
  const { isAuthenticated, token, _hasHydrated } = useAuthStore();
  const queryClient = useQueryClient();

  const cartQuery = useQuery({
    queryKey: ['cart', isAuthenticated],
    queryFn: async () => {
      // Double-check token exists before making request
      if (!token) {
        return [];
      }
      try {
        const data = await cartService.getCart();
        setCart(data);
        return data;
      } catch (error) {
        // Return empty array on auth errors
        if (error.response?.status === 401) {
          return [];
        }
        throw error;
      }
    },
    // Only fetch cart after hydration and if user is authenticated
    enabled: _hasHydrated && isAuthenticated && !!token,
    retry: false
  });

  const addToCartMutation = useMutation({
    mutationFn: ({ productId, quantity }) => cartService.addToCart(productId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    }
  });

  const updateCartMutation = useMutation({
    mutationFn: ({ itemId, quantity }) => cartService.updateCartItem(itemId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    }
  });

  const removeFromCartMutation = useMutation({
    mutationFn: cartService.removeFromCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    }
  });

  const clearCartMutation = useMutation({
    mutationFn: cartService.clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    }
  });

  return {
    cart: cartQuery.data || [],
    isLoading: cartQuery.isLoading,
    addToCart: addToCartMutation.mutate,
    updateCart: updateCartMutation.mutate,
    removeFromCart: removeFromCartMutation.mutate,
    clearCart: clearCartMutation.mutate
  };
};
