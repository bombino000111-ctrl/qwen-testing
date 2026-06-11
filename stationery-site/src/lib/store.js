import { create } from 'zustand';

const useCartStore = create((set) => ({
  items: [],
  
  addItem: (product, quantity = 1, variant = null) => set((state) => {
    const existingIndex = state.items.findIndex(
      item => item.id === product.id && item.variant === variant
    );
    
    if (existingIndex > -1) {
      const newItems = [...state.items];
      newItems[existingIndex].quantity += quantity;
      return { items: newItems };
    }
    
    return {
      items: [...state.items, { ...product, quantity, variant }]
    };
  }),
  
  removeItem: (productId, variant = null) => set((state) => ({
    items: state.items.filter(item => !(item.id === productId && item.variant === variant))
  })),
  
  updateQuantity: (productId, quantity, variant = null) => set((state) => {
    if (quantity <= 0) {
      return {
        items: state.items.filter(item => !(item.id === productId && item.variant === variant))
      };
    }
    
    return {
      items: state.items.map(item =>
        item.id === productId && item.variant === variant
          ? { ...item, quantity }
          : item
      )
    };
  }),
  
  clearCart: () => set({ items: [] }),
  
  getTotal: () => set((state) => 
    state.items.reduce((total, item) => total + (item.price * item.quantity), 0)
  ),
  
  getItemCount: () => set((state) => 
    state.items.reduce((count, item) => count + item.quantity, 0)
  ),
}));

export default useCartStore;
