"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";
import { Instagram, Star, Crown } from "lucide-react";
import Link from "next/link";

export default function Trainers() {
  const trainers = [
    {
      name: "ALEXANDER DRAKE",
      role: "MASTER OF BIOMECHANICS",
      img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80",
      rating: "5.0",
      specialty: "Hypertrophy"
    },
    {
      name: "ELARA VANCE",
      role: "ELITE VELOCITY LEAD",
      img: "https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80",
      rating: "5.0",
      specialty: "Metabolic"
    },
    {
      name: "MARCUS THORNE",
      role: "PRESTIGE PHYSIOLOGY",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80",
      rating: "5.0",
      specialty: "Strength"
    }
  ];

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white font-outfit">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-8">
                THE <span className="text-accent underline decoration-white/10 decoration-8">MASTERS</span>
              </h1>
              <div className="flex flex-col md:flex-row gap-12 justify-between items-end">
                <p className="text-lg md:text-2xl text-gray-400 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
                  EDCUATORS OF THE HIGHEST ORDER. ARCHITECTS OF THE SUPREME FORM.
                </p>
              </div>
            </motion.div>
          </section>

          <section className="container mx-auto px-6 mb-40">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
               {trainers.map((trainer, i) => (
                 <div key={i} className="group relative rounded-[4rem] overflow-hidden border border-accent/20">
                    <div className="aspect-[3/4] overflow-hidden">
                       <img 
                          src={trainer.img} 
                          alt={trainer.name} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                       />
                    </div>
                    {/* Floating Info */}
                    <div className="absolute top-8 left-8">
                       <div className="bg-black/80 backdrop-blur-md border border-accent/30 px-6 py-2 rounded-full flex items-center gap-3">
                          <Crown className="text-accent" size={14} />
                          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-white">{trainer.rating} ELITE</span>
                       </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-12">
                       <span className="text-xs font-bold text-accent uppercase tracking-[0.6em] mb-4">{trainer.specialty}</span>
                       <h3 className="text-5xl font-bebas mb-2 leading-none">{trainer.name}</h3>
                       <p className="text-gray-500 text-xs uppercase tracking-[0.4em] mb-8">{trainer.role}</p>
                       <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                          <Link href="/contact" className="flex-1">
                            <button className="w-full py-4 rounded-full bg-accent text-black font-bebas text-xl hover:bg-white transition-all">
                               BOOK MENTORSHIP
                            </button>
                          </Link>
                          <button className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:border-accent hover:text-accent transition-all">
                             <Instagram size={20} />
                          </button>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </section>

          {/* Testimonial Quote */}
          <section className="container mx-auto px-6 text-center">
             <div className="max-w-4xl mx-auto border-t border-accent/20 pt-32">
                <Star className="text-accent mx-auto mb-12" size={40} fill="currentColor" />
                <p className="text-4xl md:text-6xl font-bebas text-white uppercase italic leading-tight mb-12">
                  {"\"THE MASTER EDUCATORS AT HEART BEAT DIDN'T JUST CHANGE MY BODY; THEY RE-CODED MY ENTIRE BIOLOGICAL OPERATING SYSTEM.\""}
                </p>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-[1em]">Elite Citizen Transcript #082</span>
             </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
