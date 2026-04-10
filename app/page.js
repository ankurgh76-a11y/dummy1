"use client";

import React, { useState, useEffect } from 'react';
import RestaurantGrid from './components/RestaurantGrid';
import CategorySlider from './components/CategorySlider';

export default function Home() {
  const [city, setCity] = useState("Mumbai");
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check local Auth State on Hydration
    const loggedUser = localStorage.getItem('gourmetUser');
    if (loggedUser) {
      setUser(loggedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('gourmetUser');
    setUser(null);
  };

  return (
    <main className="relative bg-slate-950 w-full overflow-x-hidden">
      
      {/* Hero Viewport Section */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Edge-to-Edge Fullscreen Background Video */}
        <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-60 filter blur-sm scale-105"
          >
          </video>
          <img 
            src="/hero_burger_anim.webp" 
            alt="Seamless Desktop Animation" 
            className="absolute top-0 left-0 w-full h-full object-cover opacity-60 filter blur-sm scale-105"
          />
          {/* Ambient Vignette Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 to-transparent"></div>
        </div>

        {/* Hero Central Content */}
        <div className="relative z-10 flex flex-col items-center flex-1 justify-center -mt-20">
          
          {/* Animated Glow Logo */}
          <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6 tracking-tight drop-shadow-[0_0_20px_rgba(0,0,0,0.8)]">
            <span className="mr-4 inline-block transform hover:rotate-12 transition duration-300">🍽️</span>
            Gourmet<span className="text-pink-500 font-black drop-shadow-[0_0_25px_rgba(236,72,153,0.8)]">Spot</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-slate-200 drop-shadow-lg font-light tracking-wide transition-all duration-300">
            Discover the best in <span className="font-bold text-cyan-400 capitalize">{city}</span>
          </p>

          {/* Action Buttons connected to routing */}
          <div className="mt-12 flex flex-col items-center gap-6">
             <div className="flex gap-6">
               <a href="#menu" className="px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full text-white font-bold text-xl shadow-[0_10px_25px_rgba(236,72,153,0.5)] hover:-translate-y-1 transition duration-300">
                 Explore Menu
               </a>
               {user ? (
                 <button onClick={handleLogout} className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-xl hover:bg-white/20 hover:border-red-500/50 transition duration-300 group">
                   Log Out <span className="text-sm font-normal text-slate-300 group-hover:text-white">({user.split('@')[0]})</span>
                 </button>
               ) : (
                 <a href="/login" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-xl hover:bg-white/20 transition duration-300">
                   Sign In
                 </a>
               )}
             </div>

             {/* Dynamic Location Dropdown */}
             <div className="mt-4 flex items-center bg-black/40 backdrop-blur-xl border border-white/20 rounded-full px-6 py-2 shadow-xl hover:border-pink-500/50 transition">
                <span className="mr-3 text-lg">📍</span>
                <select 
                  value={city} 
                  onChange={(e) => setCity(e.target.value)}
                  className="bg-transparent text-white font-semibold text-lg outline-none cursor-pointer appearance-none pr-4"
                >
                  <option value="Mumbai" className="bg-slate-900 text-white">Mumbai</option>
                  <option value="Pune" className="bg-slate-900 text-white">Pune</option>
                </select>
             </div>
          </div>
        </div>
      </section>

      {/* Category Discovery Horizon */}
      <CategorySlider city={city} />

      {/* Menu Section Target */}
      <section id="menu" className="w-full relative z-20 bg-slate-950 py-24 px-8 border-t border-slate-900 border-t-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center transition-all duration-300">Top Restaurants in <span className="text-pink-500 capitalize">{city}</span></h2>
          <RestaurantGrid city={city} />
        </div>
      </section>

    </main>
  );
}
