import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../data/products';

/**
 * CartItem represents a single product in the shopping cart.
 * @property product - The product object
 * @property quantity - Number of this item in the cart
 */
export interface CartItem {
  product: Product;
  quantity: number;
}

/**
 * CartContextType defines the shape of the cart context.
 * Provides methods for cart management and state retrieval.
 */
interface CartContextType {
  cartItems: CartItem[];
  loading: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

// Create the context with undefined default
const CartContext = createContext<CartContextType | undefined>(undefined);

// Storage key for localStorage persistence
const CART_STORAGE_KEY = 'shopping_cart';

/**
 * CartProvider component that manages cart state and provides context to children.
 * Features:
 * - Persistent cart storage via localStorage
 * - Add/remove/update cart items
 * - Calculate totals and item counts
 * - Error handling for storage operations
 * 
 * Usage:
 * <CartProvider>
 *   <App />
 * </CartProvider>
 */
export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State for cart items and loading status
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  /**
   * Effect: Load cart from localStorage on component mount.
   * This runs only once when the provider is initialized.
   * Handles errors gracefully if stored cart is corrupted.
   */
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      // Continue with empty cart if storage fails
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Effect: Save cart to localStorage whenever items change.
   * Persists the cart so it survives page refreshes.
   * Skips saving while loading to avoid race conditions.
   */
  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      } catch (error) {
        console.error('Error saving cart to storage:', error);
        // Log but don't crash if storage fails
      }
    }
  }, [cartItems, loading]);

  /**
   * Add a product to cart or increase quantity if already present.
   * @param product - The product to add
   * @param quantity - How many to add (default: 1)
   */
  const addToCart = (product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      // Check if product already in cart
      const existingItem = prevItems.find((item) => item.product.id === product.id);
      
      if (existingItem) {
        // Increase quantity if product exists
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      
      // Add new item if not in cart
      return [...prevItems, { product, quantity }];
    });
  };

  /**
   * Remove a product from the cart entirely.
   * @param productId - ID of product to remove
   */
  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  /**
   * Update the quantity of an item in the cart.
   * If quantity is ≤ 0, removes the item from cart.
   * @param productId - ID of product to update
   * @param quantity - New quantity (must be > 0 or item is removed)
   */
  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      // Remove item if quantity goes to 0 or below
      removeFromCart(productId);
      return;
    }
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  /**
   * Clear the entire cart.
   * Useful for checkout completion or user action.
   */
  const clearCart = () => {
    setCartItems([]);
  };

  /**
   * Calculate total price of all items in cart.
   * Includes quantity × price for each item.
   * @returns Total cart value in dollars
   */
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  /**
   * Get total number of items in cart (sum of all quantities).
   * Used for cart badge display.
   * @returns Total item count
   */
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  // Provide context value to children
  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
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