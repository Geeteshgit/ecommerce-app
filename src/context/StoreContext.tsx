import React, { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import { products } from '../data/products';
import { CartItem, Product } from '../types';

type StoreContextValue = {
  products: Product[];
  cartItems: CartItem[];
  wishlistItems: Product[];
  totalItemsInCart: number;
  cartTotal: number;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  increaseQuantity: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

type StoreProviderProps = {
  children: ReactNode;
};

export function StoreProvider({ children }: StoreProviderProps) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});

  const addToCart = (productId: string) => {
    setCart((previousCart) => ({
      ...previousCart,
      [productId]: (previousCart[productId] ?? 0) + 1,
    }));
  };

  const removeFromCart = (productId: string) => {
    setCart((previousCart) => {
      const nextCart = { ...previousCart };
      delete nextCart[productId];
      return nextCart;
    });
  };

  const increaseQuantity = (productId: string) => {
    addToCart(productId);
  };

  const decreaseQuantity = (productId: string) => {
    setCart((previousCart) => {
      const currentQuantity = previousCart[productId] ?? 0;
      if (currentQuantity <= 1) {
        const nextCart = { ...previousCart };
        delete nextCart[productId];
        return nextCart;
      }

      return {
        ...previousCart,
        [productId]: currentQuantity - 1,
      };
    });
  };

  const isInWishlist = (productId: string) => Boolean(wishlist[productId]);

  const toggleWishlist = (productId: string) => {
    setWishlist((previousWishlist) => {
      const nextWishlist = { ...previousWishlist };
      if (nextWishlist[productId]) {
        delete nextWishlist[productId];
      } else {
        nextWishlist[productId] = true;
      }
      return nextWishlist;
    });
  };

  const cartItems = useMemo(() => {
    return products
      .filter((product) => cart[product.id])
      .map((product) => ({
        product,
        quantity: cart[product.id],
      }));
  }, [cart]);

  const wishlistItems = useMemo(() => {
    return products.filter((product) => wishlist[product.id]);
  }, [wishlist]);

  const totalItemsInCart = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cartItems]);

  const contextValue = useMemo(
    () => ({
      products,
      cartItems,
      wishlistItems,
      totalItemsInCart,
      cartTotal,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      isInWishlist,
      toggleWishlist,
    }),
    [cartItems, wishlistItems, totalItemsInCart, cartTotal],
  );

  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
}
