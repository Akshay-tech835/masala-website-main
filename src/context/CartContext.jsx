import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // ➕ Add new item
  const addToCart = (item) => {
    const existingItem = cartItems.find((i) => i.id === item.id);
    if (existingItem) {
      updateQuantity(item.id, item.quantity);
    } else {
      setCartItems([
        ...cartItems,
        {
          ...item,
          inStock: item.inStock ?? true, // ✅ ensure inStock exists
        },
      ]);
    }
  };

  // 🔁 Update quantity
  const updateQuantity = (id, change) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  // ❌ Remove item completely
  const removeFromCart = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // 🧾 Context value
  const value = {
    cart: cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Hook for easy access
export const useCart = () => useContext(CartContext);
