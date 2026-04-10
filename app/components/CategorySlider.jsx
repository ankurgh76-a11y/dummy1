"use client";

import React, { useState, useEffect, useRef } from "react";
import { useCart } from "./CartContext";

const CATEGORIES = [
  { name: "Burger", image: "cat_burger.png" },
  { name: "Biryani", image: "cat_biryani.png" },
  { name: "Cake", image: "cat_cake.png" },
  { name: "Healthy", image: "cat_healthy.png" },
  { name: "Pasta", image: "cat_pasta.png" },
  { name: "Pizza", image: "cat_pizza.png" },
  { name: "Sushi", image: "cat_sushi.png" },
  { name: "Desserts", image: "food_item_dessert.png" },
  { name: "Drinks", image: "food_item_drink.png" },
  { name: "Mains", image: "food_item_main.png" },
];

export default function CategorySlider({ city }) {
  const [restaurants, setRestaurants] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const sliderRef = useRef(null);
  
  const { cart, updateCartItem } = useCart();

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/restaurants");
        if (res.ok) {
          const data = await res.json();
          setRestaurants(data.restaurants || []);
        }
      } catch (err) {
        console.error("Failed to load category API bindings", err);
      }
    }
    fetchData();
  }, []);

  const handleScroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 300;
      sliderRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  // Compute matched dishes for the active category strictly within the selected City
  let matchedDishes = [];
  if (activeCategory) {
     const localRestaurants = restaurants.filter(r => r.city === city);
     localRestaurants.forEach(res => {
         res.menu.forEach(item => {
             if (item.category === activeCategory.name) {
                 matchedDishes.push({ ...item, restaurantName: res.name, restaurantImage: res.image });
             }
         });
     });
  }

  return (
    <div className="w-full relative py-12 px-8 bg-slate-950 z-20 border-t border-slate-900 border-b border-slate-900/50">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h3 className="text-3xl font-bold text-white mb-8 tracking-wide drop-shadow-md">
          What are you craving?
        </h3>

        <div className="relative w-full flex items-center group">
          <button 
            onClick={() => handleScroll('left')} 
            className="absolute left-0 z-10 -ml-4 bg-black/60 backdrop-blur border border-white/20 w-12 h-12 flex justify-center items-center rounded-full text-white hover:bg-pink-600 transition shadow-[0_5px_15px_rgba(0,0,0,0.5)] opacity-0 group-hover:opacity-100"
          >
            ←
          </button>
          
          <div 
            ref={sliderRef}
            className="flex w-full overflow-x-auto gap-8 pb-4 pt-2 no-scrollbar scroll-smooth px-4"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {CATEGORIES.map((cat) => (
              <div 
                key={cat.name} 
                onClick={() => setActiveCategory(cat)}
                className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group/cat hover:-translate-y-2 transition duration-300"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-slate-800 group-hover/cat:border-pink-500 shadow-xl transition duration-300 relative">
                   <img src={`/${cat.image}`} alt={cat.name} className="w-full h-full object-cover group-hover/cat:scale-110 transition duration-500" />
                   <div className="absolute inset-0 bg-black/20 group-hover/cat:bg-transparent transition"></div>
                </div>
                <span className="text-slate-300 font-semibold group-hover/cat:text-pink-400 group-hover/cat:font-bold transition text-lg tracking-wide">{cat.name}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={() => handleScroll('right')} 
            className="absolute right-0 z-10 -mr-4 bg-black/60 backdrop-blur border border-white/20 w-12 h-12 flex justify-center items-center rounded-full text-white hover:bg-pink-600 transition shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex opacity-0 group-hover:opacity-100"
          >
            →
          </button>
        </div>
      </div>

      {/* Category Results Modal */}
      {activeCategory && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setActiveCategory(null)}></div>
          <div className="relative bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-[0_25px_50px_rgba(0,0,0,0.8)] animate-fade-in-up">
            
            <button 
              onClick={() => setActiveCategory(null)}
              className="absolute top-4 right-4 z-[110] bg-black/60 hover:bg-pink-600 text-white w-10 h-10 rounded-full flex items-center justify-center transition border border-white/20 shadow-lg cursor-pointer"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="p-8 border-b border-slate-800 flex justify-between items-center bg-slate-900/90 shrink-0">
               <div className="flex items-center gap-4">
                  <img src={`/${activeCategory.image}`} className="w-16 h-16 rounded-full border-2 border-pink-500 object-cover shadow-[0_0_15px_rgba(236,72,153,0.4)]" alt={activeCategory.name} />
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">{activeCategory.name}</h2>
                    <p className="text-pink-400 font-semibold mt-1">Available strictly in {city}</p>
                  </div>
               </div>
               <span className="bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-full border border-slate-700 text-sm hidden md:block">
                  {matchedDishes.length} items found
               </span>
            </div>

            {/* Modal List Layer */}
            <div className="overflow-y-auto p-4 md:p-8 bg-slate-950 flex-1 custom-scrollbar">
              {matchedDishes.length === 0 ? (
                 <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <span className="text-6xl mb-4">🍽️</span>
                    <h3 className="text-2xl font-bold text-white mb-2">No {activeCategory.name} found in {city}</h3>
                    <p>Try switching cities via the dropdown or pick another craving!</p>
                 </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {matchedDishes.map((item, idx) => {
                    const cartItem = cart?.items?.find(i => i.id === item.id);
                    const qty = cartItem ? cartItem.quantity : 0;

                    return (
                      <div key={idx} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between transition hover:border-pink-500/30 group hover:shadow-lg">
                        <div className="flex items-start gap-4">
                          <img src={`/${item.image}`} alt={item.name} className="w-24 h-24 rounded-2xl object-cover shadow-md border border-slate-800" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`flex-shrink-0 w-3 h-3 rounded-full ${item.veg ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-red-500 shadow-[0_0_8px_#ef4444]"}`}></span>
                              <h4 className="text-xl font-bold text-white leading-tight line-clamp-1">{item.name}</h4>
                            </div>
                            <div className="text-xs font-semibold text-slate-400 flex items-center gap-1 mb-2">
                               <span className="text-[10px]">🏪</span> {item.restaurantName}
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-pink-400 font-bold text-xl drop-shadow-sm">₹{item.price}</span>
                              {item.discount && (
                                <span className="bg-pink-500/20 text-pink-300 text-xs px-2 py-0.5 rounded border border-pink-500/30 font-bold">
                                  {item.discount}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-5 pt-4 border-t border-slate-800 flex justify-end">
                           {/* Interactive Cart Controllers */}
                           {qty > 0 ? (
                              <div className="flex items-center bg-black/40 rounded-full border border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.2)] overflow-hidden transition h-10">
                                 <button onClick={() => updateCartItem(item.id, 'remove')} className="px-4 h-full hover:bg-pink-600 text-pink-400 hover:text-white transition font-bold text-lg flex items-center">-</button>
                                 <span className="text-white font-bold w-4 text-center text-sm">{qty}</span>
                                 <button onClick={() => updateCartItem(item.id, 'add')} className="px-4 h-full hover:bg-pink-600 text-pink-400 hover:text-white transition font-bold text-lg flex items-center">+</button>
                              </div>
                           ) : (
                              <button onClick={() => updateCartItem(item.id, 'add')} className="bg-white/5 hover:bg-pink-600 hover:scale-105 active:scale-95 text-white font-bold py-2 px-8 rounded-full border border-white/10 hover:border-pink-500 transition shadow-lg shrink-0 text-sm whitespace-nowrap">
                                 Add to Cart +
                              </button>
                           )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
