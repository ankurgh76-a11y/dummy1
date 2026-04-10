"use client";

import React, { useEffect, useState } from "react";
import { useCart } from "./CartContext";

export default function RestaurantGrid({ city }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeRestaurant, setActiveRestaurant] = useState(null);
  
  // Connect to Global Shopping Cart Context
  const { cart, updateCartItem } = useCart();

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/restaurants");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setRestaurants(data.restaurants || []);
      } catch (err) {
        console.error(err);
        setError("Error connecting to backend API.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-pink-500 text-center py-20 text-xl font-bold animate-pulse">Loading Gourmet Data...</div>;
  }

  if (error) {
    return <div className="text-red-500 text-center py-20 text-xl font-bold">{error}</div>;
  }

  const filteredRestaurants = restaurants.filter(r => r.city === city);

  if (filteredRestaurants.length === 0) {
    return <div className="text-slate-400 text-center py-20 text-xl">No restaurants found in {city}.</div>;
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRestaurants.map((restaurant) => (
          <div 
            key={restaurant.id} 
            onClick={() => setActiveRestaurant(restaurant)}
            className="bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-pink-500/50 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition duration-300 group cursor-pointer"
          >
            {/* Restaurant Image */}
            <div className="relative h-56 w-full overflow-hidden">
              <img 
                src={`/${restaurant.image}`} 
                alt={restaurant.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center justify-center">
                <span className="text-yellow-400 font-bold text-sm">★ {restaurant.rating}</span>
              </div>
            </div>

            {/* Restaurant Info */}
            <div className="p-6 flex flex-col items-start w-full">
              <h3 className="text-2xl font-bold text-white mb-2">{restaurant.name}</h3>
              
              <div className="flex gap-2 flex-wrap mb-4">
                {restaurant.tags.map((tag, idx) => (
                  <span key={idx} className="bg-white/5 px-3 py-1 rounded-full text-xs text-slate-300 border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Micro Menu Snippet */}
              <div className="mt-4 pt-4 border-t border-white/10 w-full">
                <p className="text-sm text-slate-400 mb-3">Popular Items:</p>
                <div className="flex flex-col gap-2">
                  {restaurant.menu.slice(0, 2).map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-black/30 p-2 rounded-lg">
                      <span className="text-white text-sm truncate flex-1 flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${item.veg ? "bg-green-500" : "bg-red-500"}`}></span> 
                        {item.name}
                      </span>
                      <span className="text-pink-400 font-bold text-sm ml-2 items-end">₹{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Restaurant Full Menu Modal */}
      {activeRestaurant && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setActiveRestaurant(null)}></div>
          <div className="relative bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-fade-in-up">
            
            <button 
              onClick={() => setActiveRestaurant(null)}
              className="absolute top-4 right-4 z-[110] bg-black/60 hover:bg-pink-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition border border-white/20 shadow-lg cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Header Hero */}
            <div className="relative h-64 w-full flex-shrink-0">
              <img src={`/${activeRestaurant.image}`} className="w-full h-full object-cover" alt={activeRestaurant.name}/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                <h2 className="text-5xl font-extrabold text-white drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">{activeRestaurant.name}</h2>
                <div className="flex items-center gap-4 mt-2">
                  <span className="bg-yellow-500/20 text-yellow-400 font-bold px-3 py-1 rounded-full text-sm border border-yellow-500/30">★ {activeRestaurant.rating}</span>
                  <span className="text-slate-300">📍 {activeRestaurant.city}</span>
                </div>
              </div>
            </div>

            {/* Menu List */}
            <div className="overflow-y-auto p-4 md:p-8 bg-slate-900 flex-1 custom-scrollbar">
              <h3 className="text-2xl font-bold text-white mb-6 border-b border-slate-800 pb-4">Menu Items</h3>
              <div className="flex flex-col gap-4">
                {activeRestaurant.menu.map((item) => {
                  {/* Dynamic Cart Logic Lookup */}
                  const cartItem = cart?.items?.find(i => i.id === item.id);
                  const qty = cartItem ? cartItem.quantity : 0;

                  return (
                    <div key={item.id} className="bg-slate-800/40 hover:bg-slate-800 border border-slate-700 p-4 rounded-2xl flex justify-between items-center transition group">
                      <div className="flex items-center gap-4">
                        {item.image && (
                          <img src={`/${item.image}`} alt={item.name} className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shadow-md" />
                        )}
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`flex-shrink-0 w-3 h-3 rounded-full ${item.veg ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-red-500 shadow-[0_0_8px_#ef4444]"}`}></span>
                            <h4 className="text-lg md:text-xl font-bold text-white leading-tight">{item.name}</h4>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-pink-400 font-bold text-lg">₹{item.price}</span>
                            {item.discount && (
                              <span className="bg-pink-500/20 text-pink-300 text-[10px] sm:text-xs px-2 py-0.5 rounded border border-pink-500/30 font-bold tracking-wide">
                                {item.discount}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      {/* Interactive Cart Controllers */}
                      <div className="flex-shrink-0 min-w-[120px] flex justify-end">
                        {qty > 0 ? (
                          <div className="flex items-center bg-black/40 rounded-full border border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.2)] overflow-hidden transition">
                            <button onClick={() => updateCartItem(item.id, 'remove')} className="px-4 py-2 hover:bg-pink-600 text-pink-400 hover:text-white transition font-bold text-lg">-</button>
                            <span className="text-white font-bold w-6 text-center">{qty}</span>
                            <button onClick={() => updateCartItem(item.id, 'add')} className="px-4 py-2 hover:bg-pink-600 text-pink-400 hover:text-white transition font-bold text-lg">+</button>
                          </div>
                        ) : (
                          <button onClick={() => updateCartItem(item.id, 'add')} className="bg-white/10 hover:bg-pink-600 hover:scale-105 active:scale-95 text-white font-bold py-2 px-6 rounded-full border border-white/20 transition shadow-lg shrink-0 text-sm md:text-base whitespace-nowrap">
                            Add +
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
