"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";
import { Crown, Trophy, Target, Shield } from "lucide-react";

export default function About() {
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
              <span className="text-xs font-bold text-accent uppercase tracking-[1em] mb-8 block">Est. 2024</span>
              <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-12">
                THE <span className="text-accent underline decoration-white/10 decoration-8">VAULT</span> <br /> OF POWER
              </h1>
              <p className="text-lg md:text-2xl text-gray-400 max-w-4xl mx-auto uppercase tracking-widest leading-relaxed font-bold">
                WE DIDN'T JUST BUILD A GYM. WE ARCHITECTED A SYSTEM FOR ASCENSION.
              </p>
            </motion.div>
          </section>

          {/* Philosophy */}
          <section className="container mx-auto px-6 mb-40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div className="relative">
                  <div className="absolute -inset-4 border border-accent/20 rounded-[2rem] -z-10" />
                  <h2 className="text-5xl md:text-7xl font-bebas mb-12 uppercase">BEYOND THE <br /> <span className="text-accent">LIMITS</span></h2>
                  <div className="space-y-12">
                     <AboutFacetedItem 
                        icon={<Trophy className="text-accent" />}
                        title="PRESTIGE COACHING"
                        desc="Guided by master educators who have sculpted champions."
                     />
                     <AboutFacetedItem 
                        icon={<Crown className="text-accent" />}
                        title="SOVEREIGN SPACE"
                        desc="An exclusive environment designed for pure focus and zero distractions."
                     />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-8">
                    <AboutImage src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80" />
                    <AboutImage src="https://images.unsplash.com/photo-1541534741688-6078c64b52d2?auto=format&fit=crop&q=80" />
                  </div>
                  <div className="pt-16 space-y-8">
                    <AboutImage src="https://images.unsplash.com/photo-1590239063365-7484d12be3e1?auto=format&fit=crop&q=80" />
                    <AboutImage src="https://images.unsplash.com/photo-1627483262268-9c2b5b2834b5?auto=format&fit=crop&q=80" />
                  </div>
               </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section className="bg-secondary py-24 mb-40">
             <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                   <StatItem value="100%" label="EXCLUSIVITY" />
                   <StatItem value="50+" label="MASTER TOOLS" />
                   <StatItem value="24/7" label="SECURE ACCESS" />
                   <StatItem value="5.0" label="CITIZEN RATING" />
                </div>
             </div>
          </section>

          {/* Map Section */}
          <section className="container mx-auto px-6">
            <div className="glass p-12 md:p-24 rounded-[4rem] flex flex-col items-center text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full bg-accent/5 -z-10" />
               <h2 className="text-7xl font-bebas mb-10 uppercase">THE <span className="text-accent">SANCTUARY</span></h2>
               <p className="text-gray-500 uppercase tracking-widest mb-16 max-w-xl">3rd Floor, Amrutha Varshini, 325, Road, Yelahanka New Town, Bengaluru.</p>
               <div className="w-full h-[500px] rounded-[3rem] overflow-hidden border border-accent/20 grayscale hover:grayscale-0 transition-all duration-1000">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15544.7554611585!2d77.5855!3d13.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1f9d!2sYelahanka!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                  />
               </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}

function AboutFacetedItem({ icon, title, desc }: any) {
  return (
    <div className="flex gap-8 items-start">
      <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-accent/10">
        {icon}
      </div>
      <div>
        <h4 className="text-2xl font-bebas tracking-widest mb-2 text-white">{title}</h4>
        <p className="text-gray-500 text-sm uppercase tracking-widest leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function AboutImage({ src }: { src: string }) {
  return (
    <div className="rounded-[2.5rem] overflow-hidden border border-white/10 aspect-square">
      <img src={src} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" alt="Gym" />
    </div>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <h3 className="text-6xl font-bebas text-white mb-2">{value}</h3>
      <p className="text-[10px] text-accent font-bold uppercase tracking-[0.4em]">{label}</p>
    </div>
  );
}
