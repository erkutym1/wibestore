"use client";

import { useCartStore } from "../../store/useCartStore";

export { useCartStore };

// Re-export useCart as a hook that mimics the old context but uses Zustand
export function useCart() {
  const store = useCartStore();
  
  // Zustand state and actions
  const { items, isOpen, openCart, closeCart, toggleCart, addItem, removeItem, updateQuantity, clearCart } = store;
  
  // Computed values
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return {
    items,
    isOpen,
    openCart,
    closeCart,
    toggleCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice
  };
}

// Export a dummy provider since layout still wraps with it (until I remove it)
// BUT I already removed it from layout.tsx. So this is just for safety.
export function CartProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
