"use client";

import * as React from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  image: string;
  quantity: number;
}

interface HomeCartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  bumpKey: number;
}

const HomeCartContext = React.createContext<HomeCartContextValue | null>(null);

export function HomeCartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [bumpKey, setBumpKey] = React.useState(0);

  const addItem = React.useCallback((item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setBumpKey((k) => k + 1);
    setCartOpen(true);
  }, []);

  const removeItem = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updateQuantity = React.useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((p) =>
          p.id === id ? { ...p, quantity: p.quantity + delta } : p
        )
        .filter((p) => p.quantity > 0)
    );
  }, []);

  const totalCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = React.useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <HomeCartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        cartOpen,
        setCartOpen,
        addItem,
        removeItem,
        updateQuantity,
        bumpKey,
      }}
    >
      {children}
    </HomeCartContext.Provider>
  );
}

export function useHomeCart() {
  const ctx = React.useContext(HomeCartContext);
  if (!ctx) {
    throw new Error("useHomeCart must be used within HomeCartProvider");
  }
  return ctx;
}
