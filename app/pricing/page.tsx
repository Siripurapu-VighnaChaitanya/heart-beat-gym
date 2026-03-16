"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";
import { Check, Crown, Shield, Star } from "lucide-react";
import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "ESSENTIAL",
      price: "4,999",
      features: ["Full Facility Access", "Locker Credits", "Base Coaching Diagnostics", "Sanctuary Lounge"],
      icon: <Shield className="text-gray-500" />
    },
    {
      name: "PRESTIGE",
      price: "12,999",
      features: ["Priority Access", "Master Mentorship (4x)", "Biometric Tracking", "Nutritional Engineering", "Elite Recovery Room"],
      icon: <Star className="text-accent" />,
      highlight: true
    },
    {
      name: "SOVEREIGN",
      price: "24,999",
      features: ["24/7 Red-Key Access", "Unlimited Mentorship", "Personal Logistics Lead", "Private Suite", "The Vault NFT"],
      icon: <Crown className="text-accent" />
    }
  ];

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white font-outfit">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-8">
                THE <span className="text-accent underline decoration-white/10 decoration-8">COMMITMENT.</span>
              </h1>
              <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto uppercase tracking-[0.4em] font-bold leading-relaxed">
                TRANSPARENT PASSES TO THE ZENITH OF PERFORMANCE.
              </p>
            </motion.div>
          </section>

          <section className="container mx-auto px-6 mb-40">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {plans.map((plan, i) => (
                <div 
                  key={i} 
                  className={`relative p-12 md:p-16 rounded-[4rem] border transition-all duration-500 flex flex-col ${
                    plan.highlight 
                      ? "bg-secondary border-accent shadow-[0_0_50px_rgba(212,175,55,0.15)] scale-105 z-10" 
                      : "bg-black border-white/5 hover:border-accent/40"
                  }`}
                >
                  <div className="mb-12">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10">
                       {plan.icon}
                    </div>
                    <h3 className="text-4xl font-bebas tracking-widest text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-accent font-outfit font-bold">₹</span>
                      <span className="text-6xl font-bebas text-white">{plan.price}</span>
                      <span className="text-gray-600 font-bold text-xs">/SET</span>
                    </div>
                  </div>

                  <ul className="space-y-6 mb-16 flex-1">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex gap-4 items-center text-sm font-bold text-gray-500 uppercase tracking-widest">
                        <Check className="text-accent shrink-0" size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/register">
                    <button className={`w-full py-6 rounded-full font-bebas text-2xl tracking-widest transition-all ${
                       plan.highlight 
                        ? "bg-accent text-black hover:bg-white" 
                        : "border border-white/10 text-white hover:bg-white hover:text-black"
                    }`}>
                      SELECT CONTRACT
                    </button>
                  </Link>

                  {plan.highlight && (
                    <div className="absolute top-0 right-12 -translate-y-1/2 bg-accent text-black px-6 py-2 rounded-full font-bebas text-lg tracking-widest">
                      PRESTIGE CHOICE
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Guarantee */}
          <section className="container mx-auto px-6 text-center">
             <p className="text-gray-600 uppercase tracking-[1em] text-[10px] font-bold">Absolute Transparency. No Hidden Charges. Full Integrity.</p>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
