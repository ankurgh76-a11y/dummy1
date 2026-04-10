"use client";
import React from 'react';
import { useCart } from './CartContext';

export default function CartSidebar() {
  const { cart, isCartOpen, setIsCartOpen, updateCartItem, clearCart } = useCart();

  if (!isCartOpen) {
     return (
        <button 
           onClick={() => setIsCartOpen(true)}
           className="fixed top-6 right-6 z-50 bg-black/50 backdrop-blur-md border border-white/20 p-4 rounded-full hover:bg-pink-600 transition duration-300 shadow-[0_10px_25px_rgba(0,0,0,0.5)] group"
        >
           <span className="text-2xl group-hover:scale-110 transition inline-block">🛒</span>
           {cart?.items?.length > 0 && (
             <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border border-slate-900">
               {cart.items.reduce((acc, i) => acc + i.quantity, 0)}
             </span>
           )}
        </button>
     );
  }

  return (
    <div className="fixed inset-0 z-[200] flex justify-end bg-black/40 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-md h-full bg-slate-900 border-l border-slate-800 flex flex-col shadow-2xl animate-fade-in-right">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-slate-900/80">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">🛒 Your Cart</h2>
          <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-white text-2xl transition">✕</button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {!cart?.items?.length ? (
            <p className="text-slate-500 text-center mt-10">Your belly is empty. Add some food!</p>
          ) : (
            cart.items.map(item => (
              <div key={item.id} className="bg-slate-800/50 border border-slate-700 p-4 rounded-2xl flex gap-4">
                <img src={`/${item.image}`} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h4 className="text-white font-bold">{item.name}</h4>
                    <button onClick={() => updateCartItem(item.id, 'delete')} className="text-slate-500 hover:text-red-400 text-xl">🗑️</button>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center bg-black/40 rounded-full border border-white/10 overflow-hidden">
                      <button onClick={() => updateCartItem(item.id, 'remove')} className="px-3 py-1 text-pink-400 hover:bg-pink-500/20 transition font-bold">-</button>
                      <span className="text-white font-semibold flex-1 text-center w-6">{item.quantity}</span>
                      <button onClick={() => updateCartItem(item.id, 'add')} className="px-3 py-1 text-pink-400 hover:bg-pink-500/20 transition font-bold">+</button>
                    </div>
                    <span className="text-pink-400 font-bold">₹{item.item_total_price}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        {cart?.items?.length > 0 && (
          <div className="p-6 bg-slate-950 border-t border-slate-800 pb-10">
            <div className="flex justify-between text-slate-300 mb-2">
              <span>Subtotal</span>
              <span>₹{cart.total_price}</span>
            </div>
            {cart.total_discount > 0 && (
              <div className="flex justify-between text-green-400 mb-2">
                <span>Discount</span>
                <span>- ₹{cart.total_discount}</span>
              </div>
            )}
            <div className="flex justify-between text-white text-2xl font-bold mb-6 pt-4 border-t border-white/10">
              <span>Total</span>
              <span>₹{cart.final_price}</span>
            </div>
            <button className="w-full bg-gradient-to-r from-pink-500 to-pink-600 hover:-translate-y-1 py-4 rounded-xl font-bold text-white text-xl shadow-[0_10px_20px_rgba(236,72,153,0.3)] transition">
              Checkout Seamlessly
            </button>
            <button onClick={clearCart} className="w-full mt-4 bg-transparent border border-white/20 text-slate-400 py-3 rounded-xl hover:bg-white/5 transition">
              Clear Entire Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
