"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { addDocument } from "@/lib/firestore";
import { registerUser } from "@/lib/auth";
import { motion } from "framer-motion";

export default function Register() {
  const [formData, setFormData] = useState({ 
    fullName: "", 
    email: "", 
    password: "",
    phone: "", 
    plan: "Classic",
    address: "" 
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      // 1. Create user in Firebase Auth
      await registerUser(formData.email, formData.password);
      
      // 2. Add membership details to Firestore
      const { password, ...memberData } = formData;
      await addDocument("memberships", memberData);
      
      setStatus("success");
    } catch (error: any) {
      console.error("Registration error:", error);
      setErrorMessage(error.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <SmoothScroll>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow flex items-center justify-center pt-32 pb-24">
            <div className="text-center bg-secondary p-12 rounded-[3rem] border border-white/5 max-w-xl mx-6">
              <h1 className="text-6xl font-bebas text-accent mb-6">WELCOME TO THE SQUAD</h1>
              <p className="text-xl text-gray-400 uppercase tracking-widest mb-10 leading-relaxed">
                Your membership registration was successful. Our team will contact you shortly to finalize your onboarding.
              </p>
              <button 
                onClick={() => window.location.href = "/"}
                className="bg-white text-accent px-12 py-5 rounded-full font-bebas text-3xl uppercase tracking-widest hover:bg-accent hover:text-white transition-all"
              >
                Go to Home
              </button>
            </div>
          </main>
          <Footer />
        </div>
      </SmoothScroll>
    );
  }

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="container mx-auto px-6 mb-16 text-center">
            <h1 className="text-7xl md:text-9xl font-bebas mb-8">JOIN THE <span className="text-accent">ELITE</span></h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto uppercase tracking-widest leading-relaxed">
              START YOUR TRANSFORMATION TODAY. FILL OUT THE DETAILS BELOW TO REGISTER.
            </p>
          </section>

          <section className="container mx-auto px-6 max-w-4xl">
            <div className="bg-secondary p-8 md:p-16 rounded-[3rem] border border-white/5 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32" />
              
              <form onSubmit={handleSubmit} className="relative z-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-accent outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-accent outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Create Password</label>
                      <input 
                        type="password" 
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-accent outline-none"
                        required
                        minLength={6}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-accent outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Select Plan</label>
                      <select 
                        value={formData.plan}
                        onChange={(e) => setFormData({...formData, plan: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-accent outline-none appearance-none"
                      >
                        <option value="Classic">Classic Plan - ₹1,999/mo</option>
                        <option value="Elite">Elite Plan - ₹3,999/mo</option>
                        <option value="Legacy">Legacy Plan - ₹14,999/yr</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Residential Address</label>
                      <input 
                        type="text" 
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full bg-black/50 border border-white/10 rounded-2xl px-6 py-4 text-white focus:border-accent outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {status === "error" && (
                  <p className="text-accent text-sm uppercase tracking-widest">{errorMessage}</p>
                )}

                <button 
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-accent text-white py-6 rounded-full font-bebas text-3xl uppercase tracking-[0.1em] hover:bg-white hover:text-accent transition-all duration-300 disabled:opacity-50"
                >
                  {status === "loading" ? "Processing..." : "Confirm Registration"}
                </button>
              </form>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
