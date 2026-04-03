"use client";

import { createContext, useContext, useState } from "react";

const CartContext = createContext<any>(null);

export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }: any) {
  const [cart, setCart] = useState<any[]>([]);

  // =============================
  // ADD TO CART
  // =============================
  const addToCart = (product: any) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  // =============================
  // KURANGI QTY
  // =============================
  const decreaseQty = (id: number) => {
    setCart(
      (prev) =>
        prev
          .map((item) =>
            item.id === id ? { ...item, qty: item.qty - 1 } : item
          )
          .filter((item) => item.qty > 0) // auto hapus kalau 0
    );
  };

  // =============================
  // HAPUS ITEM
  // =============================
  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // =============================
  // TOTAL
  // =============================
  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.qty, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQty,
        removeFromCart,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
