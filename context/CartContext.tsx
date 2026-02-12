import React, { createContext, ReactNode, useContext, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: any;
  size: string;
  sugar: string;
  ice: string;
  quantity: number;
}

export interface Coffee {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  image: any;
  type: string;
}

interface CartContextType {
  cart: CartItem[];
  favorites: string[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string, size?: string, sugar?: string, ice?: string) => void;
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const addToCart = (item: CartItem) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (cartItem) =>
          cartItem.id === item.id &&
          cartItem.size === item.size &&
          cartItem.sugar === item.sugar &&
          cartItem.ice === item.ice
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        const existingItem = newCart[existingItemIndex];
        newCart[existingItemIndex] = {
          ...existingItem,
          quantity: existingItem.quantity + item.quantity
        };
        return newCart;
      } else {
        return [...prevCart, item];
      }
    });
  };

  const removeFromCart = (itemId: string, size?: string, sugar?: string, ice?: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.id === itemId && (!size || item.size === size) && (!sugar || item.sugar === sugar) && (!ice || item.ice === ice))
      )
    );
  };

  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const isFavorite = (itemId: string) => favorites.includes(itemId);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        favorites,
        addToCart,
        removeFromCart,
        toggleFavorite,
        isFavorite,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
