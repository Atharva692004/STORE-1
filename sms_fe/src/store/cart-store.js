import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  totalItems: 0,
  totalAmount: 0,
  
  setCart: (items) => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    set({ items, totalItems, totalAmount });
  },
  
  addItem: (item) => {
    set((state) => {
      const existingItem = state.items.find(i => i.productId === item.productId);
      let newItems;
      
      if (existingItem) {
        newItems = state.items.map(i =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      } else {
        newItems = [...state.items, item];
      }
      
      const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
      const totalAmount = newItems.reduce((sum, i) => sum + (i.product.price * i.quantity), 0);
      
      return { items: newItems, totalItems, totalAmount };
    });
  },
  
  updateItem: (itemId, quantity) => {
    set((state) => {
      const newItems = state.items.map(i =>
        i.id === itemId ? { ...i, quantity } : i
      );
      
      const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
      const totalAmount = newItems.reduce((sum, i) => sum + (i.product.price * i.quantity), 0);
      
      return { items: newItems, totalItems, totalAmount };
    });
  },
  
  removeItem: (itemId) => {
    set((state) => {
      const newItems = state.items.filter(i => i.id !== itemId);
      const totalItems = newItems.reduce((sum, i) => sum + i.quantity, 0);
      const totalAmount = newItems.reduce((sum, i) => sum + (i.product.price * i.quantity), 0);
      
      return { items: newItems, totalItems, totalAmount };
    });
  },
  
  clearCart: () => {
    set({ items: [], totalItems: 0, totalAmount: 0 });
  }
}));
