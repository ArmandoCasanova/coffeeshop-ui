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
      logger.setContext(LogContext.CART);
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      logger.debug("Cart saved to storage", {
        itemsCount: items.length,
        totalPrice: items.reduce((sum, item) => sum + item.price_at_purchase * item.quantity, 0),
      });
    } catch (error) {
      logger.error("Error saving cart to storage", error as Error);
    }
  };

  const loadCart = async () => {
    try {
      logger.setContext(LogContext.CART);
      const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
        logger.debug("Cart loaded from storage", {
          itemsCount: parsedCart.length,
        });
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
      logger.setContext(LogContext.CART);
      logger.debug("User logged out, clearing cart");
      setCartItems([]);
    }
  }, [user]);

  useEffect(() => {
    saveCart(cartItems);
  }, [cartItems]);

  const addToCart = (item: TCustomizedProduct) => {
    logger.setContext(LogContext.CART);
    setCartItems((prev) => [...prev, item]);
    logger.info("Item added to cart", {
      productId: item.id,
      price: item.price_at_purchase,
      quantity: item.quantity,
      cartSize: cartItems.length + 1,
    });
  };

  const removeFromCart = (index: number) => {
    logger.setContext(LogContext.CART);
    const removedItem = cartItems[index];
    setCartItems((prev) => prev.filter((_, i) => i !== index));
    logger.info("Item removed from cart", {
      productId: removedItem?.id,
      price: removedItem?.price_at_purchase,
      cartSize: cartItems.length - 1,
    });
  };

  const updateQuantity = (index: number, quantity: number) => {
    logger.setContext(LogContext.CART);
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    const item = cartItems[index];
    setCartItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, quantity } : item))
    );
    logger.debug("Item quantity updated", {
      productId: item?.id,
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

