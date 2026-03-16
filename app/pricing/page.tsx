"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getDocuments } from "@/lib/firestore";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const fallbackPlans = [
  { 
    id: "1", 
    name: "Classic", 
    price: "₹1,999", 
    period: "Month",
    features: ["Standard Access", "Locker Room", "Cardio Zone", "Basic Support"],
    highlight: false
  },
  { 
    id: "2", 
    name: "Elite", 
    price: "₹3,999", 
    period: "Month",
    features: ["All-Day Access", "Sauna & Spa", "Personal Training", "Group Classes", "Supplements Discount"],
    highlight: true
  },
  { 
    id: "3", 
    name: "Legacy", 
    price: "₹14,999", 
    period: "Year",
    features: ["Full VIP Access", "24/7 Support", "Private Coaching", "Nutrition Plan", "Merch Starter Pack"],
    highlight: false
  },
];

export default function Pricing() {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const data = await getDocuments("pricing");
        setPlans(data.length > 0 ? data : fallbackPlans);
      } catch (error) {
        console.error("Error fetching pricing:", error);
        setPlans(fallbackPlans);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="container mx-auto px-6 mb-24 text-center">
            <h1 className="text-7xl md:text-9xl font-bebas mb-8">CHOOSE YOUR <span className="text-accent">LEGACY</span></h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto uppercase tracking-widest leading-relaxed">
              TRANSPARENT PRICING FOR SERIOUS RESULTS. NO HIDDEN FEES, JUST PURE GAINS.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {plans.map((plan, i) => (
                <motion.div 
                  key={plan.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative p-12 rounded-[2.5rem] border ${
                    plan.highlight 
                      ? "bg-accent border-accent text-white shadow-[0_20px_50px_rgba(255,46,0,0.3)] scale-105 z-10" 
                      : "bg-secondary border-white/5 text-white"
                  } flex flex-col`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-accent px-6 py-2 rounded-full font-bebas text-lg uppercase tracking-widest">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-5xl font-bebas mb-2 uppercase tracking-tight">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-6xl font-bebas">{plan.price}</span>
                    <span className={`text-lg uppercase opacity-60`}>/ {plan.period}</span>
                  </div>

                  <ul className="space-y-6 mb-12 flex-grow">
                    {plan.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex gap-4 items-start">
                        <div className={`mt-1 p-1 rounded-full ${plan.highlight ? "bg-white text-accent" : "bg-accent text-white"}`}>
                          <Check size={14} strokeWidth={4} />
                        </div>
                        <span className="text-lg leading-tight uppercase font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/register" className="w-full">
                    <button className={`w-full py-5 rounded-full font-bebas text-2xl uppercase tracking-widest transition-all ${
                      plan.highlight 
                        ? "bg-white text-accent hover:bg-black hover:text-white" 
                        : "bg-accent text-white hover:bg-white hover:text-accent font-bebas"
                    }`}>
                      Select Plan
                    </button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
