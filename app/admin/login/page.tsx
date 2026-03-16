"use client";

import { useState } from "react";
import { loginAdmin } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await loginAdmin(email, password);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-secondary p-12 rounded-[2.5rem] border border-white/5">
        <h1 className="text-4xl font-bebas text-center mb-10 tracking-widest uppercase">
          Admin <span className="text-accent">Portal</span>
        </h1>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Admin Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
              required
            />
          </div>
          
          {error && <p className="text-accent text-sm uppercase tracking-tight">{error}</p>}
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-accent text-white py-5 rounded-full font-bebas text-2xl uppercase tracking-widest hover:bg-white hover:text-accent transition-all duration-300 disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
