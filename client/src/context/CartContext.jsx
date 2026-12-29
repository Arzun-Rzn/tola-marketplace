import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_STORAGE_KEY = 'tola_cart_v1';
const FREE_DELIVERY_THRESHOLD = 999;
const STANDARD_DELIVERY_FEE = 79;

const CartContext = createContext(null);

function readInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsers
    }
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    if (!product || quantity < 1) return;
    setItems((prev) => {
      const existing = prev.find((entry) => entry.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === product.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          brand: product.brand,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          deliveryEta: product.deliveryEta,
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.id === productId ? { ...entry, quantity } : entry
      )
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((entry) => entry.id !== productId));
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const mrpTotal = items.reduce((acc, item) => acc + (item.mrp || item.price) * item.quantity, 0);
    const savings = Math.max(0, mrpTotal - subtotal);
    const deliveryFee =
      items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
    const grandTotal = subtotal + deliveryFee;

    return {
      totalItems,
      subtotal,
      savings,
      deliveryFee,
      grandTotal,
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      amountLeftForFreeDelivery: Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal),
    };
  }, [items]);

  const value = {
    items,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    ...summary,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}