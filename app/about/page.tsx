"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";

export default function About() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white">
        <Navbar />
        
        <main className="pt-40 pb-24">
          {/* Header */}
          <section className="container mx-auto px-6 mb-32">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <span className="text-xs font-syne font-bold text-accent uppercase tracking-[1em] mb-8 block">Est. 2024</span>
              <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-12">
                THE <span className="text-accent glow-text">{"ELITE"}</span> <br /> CODE
              </h1>
              <p className="text-xl md:text-3xl font-syne text-gray-400 max-w-4xl uppercase tracking-widest leading-relaxed font-bold">
                WE DIDN'T JUST BUILD A GYM. WE ARCHITECTED A SYSTEM FOR ASCENSION.
              </p>
            </motion.div>
          </section>

          {/* Full Width Image Section */}
          <section className="w-full h-[60vh] relative mb-32 overflow-hidden border-y border-white/10">
            <img 
               src="/assets/gallery/Screenshot 2026-03-16 180054.png" 
               className="w-full h-full object-cover grayscale opacity-60" 
               alt="Gym Interior" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
          </section>

          {/* Philosophy Section */}
          <section className="container mx-auto px-6 mb-40">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
               <div>
                  <h2 className="text-5xl md:text-7xl font-bebas mb-12">BEYOND THE <br /> <span className="text-white/30">{"METAL"}</span></h2>
                  <div className="space-y-10">
                     <div>
                        <h4 className="text-accent font-bebas text-2xl tracking-widest mb-4">01. BIOMECHANICS FIRST</h4>
                        <p className="text-gray-500 font-syne uppercase tracking-widest leading-loose">
                           Every movement at Heart Beat starts with fundamental anatomy. We optimize before we intensify.
                        </p>
                     </div>
                     <div>
                        <h4 className="text-accent font-bebas text-2xl tracking-widest mb-4">02. THE ECOSYSTEM</h4>
                        <p className="text-gray-500 font-syne uppercase tracking-widest leading-loose">
                           Cinematic lighting, premium textures, and curated acoustics designed to induce flow-state.
                        </p>
                     </div>
                  </div>
               </div>
               <div className="relative">
                  <div className="glass p-4 rounded-[3rem] rotate-3 hover:rotate-0 transition-transform duration-700">
                     <img src="/assets/gallery/Screenshot 2026-03-16 180553.png" className="rounded-[2.5rem] w-full grayscale" alt="Training" />
                  </div>
                  <div className="absolute -top-20 -left-20 w-80 h-80 bg-accent/10 blur-[120px] rounded-full" />
               </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section className="py-24 border-y border-white/5 bg-secondary/20">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                {[
                  { label: "Elite Members", val: "500+" },
                  { label: "Pro Trainers", val: "20+" },
                  { label: "Bespoke Plans", val: "100%" },
                  { label: "Impact Score", val: "MAX" },
                ].map((stat, i) => (
                  <div key={i} className="text-center group">
                    <div className="text-6xl md:text-8xl font-bebas text-accent mb-4 group-hover:scale-110 group-hover:glow-text transition-all duration-500">{stat.val}</div>
                    <div className="text-[10px] uppercase tracking-[0.6em] text-gray-500 font-bold font-syne">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Location Focus */}
          <section className="py-40 container mx-auto px-6">
             <div className="flex flex-col md:flex-row gap-24 items-center">
                <div className="md:w-1/2">
                    <img src="/assets/gallery/Screenshot 2026-03-16 180114.png" className="rounded-[4rem] border border-white/10" alt="Yelahanka Sanctuary" />
                </div>
                <div className="md:w-1/2">
                   <h2 className="text-6xl font-bebas leading-[0.9] mb-8">THE YELAHANKA <br /> SANCTUARY</h2>
                   <p className="text-lg font-syne text-gray-400 leading-relaxed uppercase tracking-widest mb-10">
                      Located in the heart of Yelahanka New Town, our facility stands as a beacon for those who refuse the standard fitness conglomerate experience.
                   </p>
                   <div className="glass p-8 rounded-3xl">
                      <p className="text-white font-bebas text-xl tracking-widest mb-2">Visit Identity</p>
                      <p className="text-gray-500 font-syne text-xs tracking-widest">3Floor 3 Road, Amrutha Varshini, Bengaluru</p>
                   </div>
                </div>
             </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
