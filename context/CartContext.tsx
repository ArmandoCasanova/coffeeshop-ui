import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { logger, LogContext } from "@/utils/logger";
import { TCustomizedProduct } from "@/models/Product";
import { useAuth } from "./AuthProvider";

interface CartContextType {
  cartItems: TCustomizedProduct[];
  addToCart: (item: TCustomizedProduct) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => Promise<void>;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "@coffeeshop:cart";

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<TCustomizedProduct[]>([]);
  const { user } = useAuth();

  const saveCart = async (items: TCustomizedProduct[]) => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      logger.error("Error saving cart to storage", error as Error);
    }
  };

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      } else {
        setCartItems([]);
      }
    } catch (error) {
      logger.error("Error loading cart from storage", error as Error);
      setCartItems([]);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    if (!user) {
      setCartItems([]);
    }
  }, [user]);

  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  const addToCart = (item: TCustomizedProduct) => {
    setCartItems((prev) => [...prev, item]);
    logger.info("Item added to cart");
  };

  const removeFromCart = (index: number) => {
    const removedItem = cartItems[index];
    setCartItems((prev) => prev.filter((_, i) => i !== index));
    logger.info("Item removed from cart");
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    const item = cartItems[index];
    setCartItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity } : item))
    );
    logger.debug("Item quantity updated", {
      productId: item?.product_id,
      newQuantity: quantity,
      index,
    });
  };

  const clearCart = async () => {
    logger.setContext(LogContext.CART);
    setCartItems([]);
    try {
      await AsyncStorage.removeItem(CART_STORAGE_KEY);
      logger.info("Cart cleared");
    } catch (error) {
      logger.error("Error clearing cart from storage", error as Error);
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + item.price_at_purchase * item.quantity;
    }, 0);
  };

  const getCartItemCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

