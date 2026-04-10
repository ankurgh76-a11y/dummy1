"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please fill in both email and password.");
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const endpoint = isSignUp ? '/api/signup' : '/api/signin';

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok && data.status === "success") {
        // Successful Auth
        localStorage.setItem('gourmetUser', data.user || email);
        router.push('/');
      } else {
        // Failed Auth
        setErrorMsg(data.error || "Authentication failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Server error. Please ensure python backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden opacity-30 select-none pointer-events-none">
        <img src="/hero_burger_anim.webp" alt="Background" className="w-full h-full object-cover filter blur-2xl scale-110" />
      </div>

      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-2xl border border-slate-700 rounded-3xl p-8 z-10 shadow-[0_25px_50px_rgba(0,0,0,0.5)] animate-fade-in-up">
        <div className="text-center mb-8">
           <h1 className="text-4xl font-extrabold text-white mb-2">{isSignUp ? "Join GourmetSpot" : "Welcome Back"} 🍽️</h1>
           <p className="text-slate-400">
             {isSignUp ? "Sign up to track your epic meals." : "Sign in to sync your Gourmet cart."}
           </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {errorMsg && (
            <div className="bg-red-500/20 border border-red-500 text-red-300 text-sm p-3 rounded-lg text-center font-semibold">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-slate-400 text-sm font-semibold mb-2">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-slate-800/50 border border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition" 
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm font-semibold mb-2">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-slate-800/50 border border-slate-600 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition" 
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className={`mt-6 w-full py-4 text-white rounded-xl font-bold text-lg transition transform shadow-[0_10px_20px_rgba(236,72,153,0.3)] 
              ${loading ? 'bg-slate-700 cursor-not-allowed' : 'bg-gradient-to-r from-pink-500 to-pink-600 hover:-translate-y-1'}`}
          >
            {loading ? 'Authenticating...' : (isSignUp ? 'Sign Up' : 'Sign In')}
          </button>
        </form>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm font-medium">
          <button 
            onClick={() => { setIsSignUp(!isSignUp); setErrorMsg(''); }} 
            className="text-slate-300 hover:text-white transition"
          >
            {isSignUp ? "Already have an account? Sign in." : "Don't have an account? Sign up."}
          </button>
          <a href="/" className="text-pink-500 hover:text-pink-400 transition underline decoration-pink-500/30 underline-offset-4">
            &larr; Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
