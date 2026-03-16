"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Link from "next/link";
import { Zap, Target, UserCheck, Flame, Dumbbell, Apple, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Dumbbell size={32} />,
    title: "Hypertrophy Lab",
    description: "Scientific mass construction using elite-only equipment and periodic phase programming.",
    tags: ["Strength", "Bodybuilding"]
  },
  {
    icon: <Flame size={32} />,
    title: "Metabolic Forge",
    description: "High-intensity cardiac structural changes designed to maximize caloric output.",
    tags: ["HIIT", "Endurance"]
  },
  {
    icon: <UserCheck size={32} />,
    title: "Blueprint Coaching",
    description: "1-on-1 athletic architecture involving biometrics, nutrition, and movement mastery.",
    tags: ["Personal", "Elite"]
  },
  {
    icon: <Zap size={32} />,
    title: "Functional Flow",
    description: "Real-world movement patterns involving sleds, ropes, and multi-planar stability.",
    tags: ["Movement", "Agility"]
  },
  {
    icon: <Target size={32} />,
    title: "Performance recovery",
    description: "Strategic inflammation management including sauna, compression, and mobility.",
    tags: ["Recovery", "Health"]
  },
  {
    icon: <Apple size={32} />,
    title: "Nutritional Tech",
    description: "Data-driven fueling strategies tailored to your specific metabolic rate and goals.",
    tags: ["Fuel", "Strategy"]
  }
];

export default function Services() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32">
            <h1 className="text-8xl md:text-[10vw] font-bebas leading-[0.85] mb-8">
              THE <span className="text-accent glow-text">{"PROGRAMS"}</span>
            </h1>
            <p className="text-lg md:text-2xl font-syne text-gray-500 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
              PRECISION-ENGINEERED BLUEPRINTS FOR HUMAN SUPREMACY.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {services.map((service, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass group p-12 rounded-[3.5rem] relative overflow-hidden transition-all duration-700 hover:bg-white/5"
                >
                   <div className="absolute top-10 right-10 p-4 rounded-full border border-white/10 group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                      <ArrowUpRight size={20} />
                   </div>
                   
                   <div className="text-accent mb-12 group-hover:scale-110 group-hover:glow-text transition-all duration-500">
                      {service.icon}
                   </div>
                   
                   <div className="flex gap-4 mb-6">
                      {service.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-syne font-bold uppercase tracking-widest text-white/30 border border-white/5 px-4 py-1 rounded-full">{tag}</span>
                      ))}
                   </div>
                   
                   <h3 className="text-5xl font-bebas mb-6 group-hover:text-white transition-colors">
                     {service.title}
                   </h3>
                   
                   <p className="text-gray-400 font-syne text-sm uppercase tracking-widest leading-loose mb-10 max-w-sm">
                     {service.description}
                   </p>
                   
                   <Link href="/contact" className="text-xs font-bebas tracking-[0.3em] text-white/50 group-hover:text-white transition-all underline underline-offset-8">
                      RESERVE ARCHITECT
                   </Link>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Banner */}
          <section className="container mx-auto px-6 mt-40">
            <div className="relative p-20 md:p-32 rounded-[4rem] overflow-hidden text-center glass">
               <div className="absolute top-0 left-0 w-full h-full bg-accent/5 blur-[120px]" />
               <h2 className="text-5xl md:text-8xl font-bebas mb-12 relative z-10">UNSURE OF <br /> YOUR <span className="text-accent glow-text">{"POTENTIAL?"}</span></h2>
               <p className="text-lg font-syne text-gray-500 uppercase tracking-widest mb-16 relative z-10 max-w-2xl mx-auto">Book a diagnostic consultation with our head of performance.</p>
               <Link href="/contact" className="relative z-10">
                 <button className="bg-white text-black px-12 py-5 rounded-full font-bebas text-3xl hover:bg-accent hover:text-white transition-all duration-500 glow">
                   Initiate Diagnostic
                 </button>
               </Link>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
