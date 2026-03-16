"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";
import { Shield, Zap, Target, Crown } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      title: "PRESTIGE STRENGTH",
      category: "HYPERTROPHY",
      desc: "Hyper-focused muscular sculpting using world-class resistance engineering.",
      icon: <Target size={32} />,
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80"
    },
    {
      title: "VELOCITY MATRIX",
      category: "ATHLETICISM",
      desc: "Elite metabolic conditioning designed for professional-grade explosiveness.",
      icon: <Zap size={32} />,
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80"
    },
    {
      title: "SOVEREIGN YOGA",
      category: "MIND-BODY",
      desc: "Architecting internal balance and structural integrity in absolute silence.",
      icon: <Shield size={32} />,
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80"
    },
    {
       title: "OLYMPIAN PROTOCOL",
       category: "PERFORMANCE",
       desc: "Personalized biological optimization mentored by elite performance leads.",
       icon: <Crown size={32} />,
       img: "https://images.unsplash.com/photo-1591117207239-788cd82346b7?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white font-outfit">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32">
            <h1 className="text-8xl md:text-[10vw] font-bebas leading-[0.85] mb-8">
              THE <span className="text-accent underline decoration-white/10 decoration-8">PROGRAMS</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
              PRECISION-ENGINEERED BLUEPRINTS FOR HUMAN SUPREMACY.
            </p>
          </section>

          <section className="container mx-auto px-6 mb-40">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
              {services.map((service, i) => (
                <div key={i} className="group relative rounded-[4rem] overflow-hidden aspect-[16/10] border border-white/5">
                   <img 
                      src={service.img} 
                      alt={service.title} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                   
                   <div className="absolute bottom-16 left-16 right-16">
                      <div className="flex items-center gap-6 mb-8 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                         <div className="w-12 h-12 rounded-full border border-accent/50 flex items-center justify-center text-accent">
                            {service.icon}
                         </div>
                         <span className="text-xs font-bold text-accent uppercase tracking-[0.6em]">{service.category}</span>
                      </div>
                      <h3 className="text-5xl md:text-7xl font-bebas mb-6 leading-none">{service.title}</h3>
                      <p className="text-gray-400 text-sm uppercase tracking-widest max-w-md hidden group-hover:block animate-fade-in">
                        {service.desc}
                      </p>
                   </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="container mx-auto px-6">
            <div className="relative border border-accent/20 p-20 md:p-32 rounded-[5rem] overflow-hidden text-center bg-secondary">
               <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
               <h2 className="text-5xl md:text-8xl font-bebas mb-12 relative z-10">UNSURE OF <br /> YOUR <span className="text-accent">POTENTIAL?</span></h2>
               <p className="text-lg text-gray-500 uppercase tracking-widest mb-16 relative z-10 max-w-2xl mx-auto">Book a diagnostic consultation with our head of performance.</p>
               <Link href="/contact" className="relative z-10">
                 <button className="bg-accent text-black px-16 py-6 rounded-full font-bebas text-3xl hover:bg-white transition-all shadow-2xl">
                    INQUIRY TRANSMISSION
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
