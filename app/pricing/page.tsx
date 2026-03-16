"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getDocuments } from "@/lib/firestore";
import { Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const fallbackPlans = [
  { id: "1", name: "Essentials", price: "₹1,999", period: "Month", features: ["Access Level 01", "Digital Concierge", "Locker Sanctuary"], highlight: false },
  { id: "2", name: "Performance", price: "₹3,999", period: "Month", features: ["Access Level 02", "Monthly Blueprint", "Sauna & Recovery", "Nutrition Tech"], highlight: true },
  { id: "3", name: "Absolute", price: "₹14,999", period: "Year", features: ["Unrestricted Access", "Biometric Testing", "Private Studio", "Elite Appraisals"], highlight: false },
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
        setPlans(fallbackPlans);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-8">
                SELECT <br /> <span className="text-accent glow-text">{"COMMITMENT."}</span>
              </h1>
              <p className="text-lg md:text-2xl font-syne text-gray-500 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
                TRANSPARENT PASSES TO PEAK HUMAN PERFORMANCE.
              </p>
            </motion.div>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-stretch">
              {plans.map((plan, i) => (
                <motion.div 
                  key={plan.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col p-12 rounded-[3.5rem] ${
                    plan.highlight 
                      ? "glass-accent border-accent/20 bg-accent/5 glow scale-105 z-10" 
                      : "glass border-white/5 bg-white/5"
                  } border`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-accent text-white px-8 py-2 rounded-full font-bebas text-xl uppercase tracking-[0.3em] glow shadow-2xl">
                      The Protocol
                    </div>
                  )}

                  <h3 className="text-5xl font-bebas mb-2 text-white">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-10">
                    <span className="text-6xl font-bebas text-white">{plan.price}</span>
                    <span className="text-xs font-syne font-bold uppercase tracking-widest text-gray-500">/ {plan.period}</span>
                  </div>

                  <ul className="space-y-6 mb-16 flex-grow">
                    {plan.features.map((feature: string, idx: number) => (
                      <li key={idx} className="flex gap-4 items-center">
                        <div className={`w-2 h-2 rounded-full ${plan.highlight ? "bg-accent" : "bg-white/20"}`} />
                        <span className="text-xs font-syne uppercase tracking-widest font-bold text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/register" className="group">
                    <button className={`w-full py-6 rounded-full font-bebas text-3xl transition-all duration-500 relative overflow-hidden ${
                      plan.highlight 
                        ? "bg-white text-black hover:bg-black hover:text-white" 
                        : "bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black"
                    }`}>
                      <span className="relative z-10 flex items-center justify-center gap-4">
                        Initialize Pass <ArrowRight size={24} className="group-hover:translate-x-3 transition-transform" />
                      </span>
                    </button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Bottom Banner */}
          <section className="container mx-auto px-6 mt-40">
             <div className="flex flex-col md:flex-row justify-between items-center gap-12 p-16 glass rounded-[3rem]">
                <div className="max-w-xl">
                   <h4 className="text-4xl font-bebas mb-4">Enterprise / Team access?</h4>
                   <p className="text-gray-500 font-syne text-xs uppercase tracking-widest font-bold">Bespoke packages for athletic teams and high-end organizations.</p>
                </div>
                <Link href="/contact">
                   <button className="text-accent font-bebas text-2xl tracking-[0.3em] underline underline-offset-8 hover:text-white transition-colors">Contact Relations</button>
                </Link>
             </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
