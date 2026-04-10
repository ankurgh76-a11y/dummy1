"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total_price: 0, total_discount: 0, final_price: 0 });
  const [isCartOpen, setIsCartOpen] = useState(false);

  async function fetchCart() {
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        setCart(data);
      }
    } catch (e) {
      console.error("Cart fetch error", e);
    }
  }

  async function updateCartItem(itemId, action) {
    if (typeof window !== "undefined" && !localStorage.getItem("gourmetUser")) {
       window.location.href = "/login";
       return;
    }
    
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, action })
      });
      if (res.ok) {
        const data = await res.json();
        setCart(data.cart);
        if(action === "add" && !isCartOpen) {
           setIsCartOpen(true);
        }
      }
    } catch (e) {
      console.error("Cart update error", e);
    }
  }

  async function clearCart() {
    try {
      const res = await fetch("/api/cart", { method: "DELETE" });
      if (res.ok) {
        const data = await res.json();
        setCart(data.cart);
      }
    } catch (e) { console.error("Cart clear error", e); }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider value={{ cart, updateCartItem, clearCart, isCartOpen, setIsCartOpen }}>
      {children}
    </CartContext.Provider>
  );
}
