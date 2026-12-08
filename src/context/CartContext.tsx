'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, WeightOption } from '../types/product';
import { CartItem, CartBundleItem } from '../types/cart';

interface CartContextType {
  items: CartItem[];
  bundles: CartBundleItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (product: Product, selectedWeight?: WeightOption, quantity?: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  addBundle: (bundle: Omit<CartBundleItem, 'id' | 'quantity'>) => void;
  updateBundleQuantity: (bundleId: string, delta: number) => void;
  removeBundle: (bundleId: string) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  freeShippingProgress: number;
  amountNeededForFreeShipping: number;
  isCheckoutModalOpen: boolean;
  setIsCheckoutModalOpen: (open: boolean) => void;
}

const FREE_SHIPPING_THRESHOLD = 999;

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [bundles, setBundles] = useState<CartBundleItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from LocalStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedItems = localStorage.getItem('ceeyme_cart_items');
        const savedBundles = localStorage.getItem('ceeyme_cart_bundles');
        if (savedItems) setItems(JSON.parse(savedItems));
        if (savedBundles) setBundles(JSON.parse(savedBundles));
      } catch (e) {
        console.error('Failed to load cart state', e);
      } finally {
        setIsInitialized(true);
      }
    }
  }, []);

  // Save to LocalStorage on update
  useEffect(() => {
    if (isInitialized && typeof window !== 'undefined') {
      try {
        localStorage.setItem('ceeyme_cart_items', JSON.stringify(items));
        localStorage.setItem('ceeyme_cart_bundles', JSON.stringify(bundles));
      } catch (e) {
        console.error('Failed to save cart state', e);
      }
    }
  }, [items, bundles, isInitialized]);

  const addItem = (product: Product, selectedWeight?: WeightOption, quantity = 1) => {
    const weight = selectedWeight || product.weightOptions[0];
    const itemId = `${product.id}-${weight.label.replace(/\s+/g, '-').toLowerCase()}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: itemId, product, selectedWeight: weight, quantity }];
    });

    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addBundle = (bundleData: Omit<CartBundleItem, 'id' | 'quantity'>) => {
    const bundleId = `bundle-${Date.now()}`;
    const newBundle: CartBundleItem = {
      ...bundleData,
      id: bundleId,
      quantity: 1,
    };
    setBundles((prev) => [...prev, newBundle]);
    setIsCartOpen(true);
  };

  const updateBundleQuantity = (bundleId: string, delta: number) => {
    setBundles((prev) =>
      prev
        .map((b) => {
          if (b.id === bundleId) {
            const newQty = b.quantity + delta;
            return newQty > 0 ? { ...b, quantity: newQty } : null;
          }
          return b;
        })
        .filter(Boolean) as CartBundleItem[]
    );
  };

  const removeBundle = (bundleId: string) => {
    setBundles((prev) => prev.filter((b) => b.id !== bundleId));
  };

  const clearCart = () => {
    setItems([]);
    setBundles([]);
  };

  const itemsSubtotal = items.reduce(
    (sum, item) => sum + item.selectedWeight.price * item.quantity,
    0
  );

  const bundlesSubtotal = bundles.reduce(
    (sum, bundle) => sum + bundle.bundlePrice * bundle.quantity,
    0
  );

  const subtotal = itemsSubtotal + bundlesSubtotal;

  const totalItemsCount =
    items.reduce((sum, item) => sum + item.quantity, 0) +
    bundles.reduce((sum, bundle) => sum + bundle.quantity, 0);

  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <CartContext.Provider
      value={{
        items,
        bundles,
        isCartOpen,
        setIsCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        addBundle,
        updateBundleQuantity,
        removeBundle,
        clearCart,
        totalItemsCount,
        subtotal,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        freeShippingProgress,
        amountNeededForFreeShipping,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
