"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import BMICalculator from "@/components/BMICalculator";
import Reviews from "@/components/Reviews";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Trophy, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        
        <main>
          <Hero />

          {/* About Quick Section */}
          <section className="py-32 relative overflow-hidden">
             <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-24 items-center">
                   <div className="lg:w-1/2 relative">
                      <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="relative z-10 rounded-3xl overflow-hidden border border-white/10"
                      >
                         <img 
                           src="/assets/gallery/Screenshot 2026-03-16 180021.png" 
                           alt="Premium Training" 
                           className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000"
                         />
                      </motion.div>
                      <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 blur-[100px] rounded-full z-0" />
                   </div>
                   <div className="lg:w-1/2">
                      <span className="text-xs font-syne font-bold text-accent uppercase tracking-[0.8em] mb-6 block">The Legacy</span>
                      <h2 className="text-6xl md:text-8xl font-bebas leading-[0.9] mb-8">WHERE <br /> <span className="text-white/40">{"LIMITS"}</span> EXPIRE</h2>
                      <p className="text-lg font-syne text-gray-400 leading-relaxed max-w-lg mb-12 uppercase tracking-widest">
                        Heart Beat Gym isn't for everyone. It's for those who demand the absolute best from their bodies and their environment. 
                      </p>
                      <Link href="/about" className="group flex items-center gap-6 text-xl font-bebas tracking-widest text-white">
                        Learn Story <span className="p-4 rounded-full glass group-hover:bg-accent transition-all duration-500"><ArrowRight size={20} /></span>
                      </Link>
                   </div>
                </div>
             </div>
          </section>

          {/* High-End Feature Grid */}
          <section className="py-32 bg-secondary/30">
            <div className="container mx-auto px-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden">
                  {[
                    { label: "Elite Coaching", icon: Users, desc: "Personalized blueprints by pro athletes." },
                    { label: "Pro Equipment", icon: Zap, desc: "Hand-picked gear for maximum hypertrophy." },
                    { label: "Achievement", icon: Trophy, desc: "A community built on documented success." }
                  ].map((feat, i) => (
                    <div key={i} className="bg-background p-16 hover:bg-secondary transition-colors duration-500 group">
                       <feat.icon className="text-accent mb-8 group-hover:scale-110 transition-transform" size={40} />
                       <h3 className="text-3xl font-bebas mb-6 tracking-wide">{feat.label}</h3>
                       <p className="text-gray-500 text-sm font-syne uppercase tracking-widest leading-loose">{feat.desc}</p>
                    </div>
                  ))}
               </div>
            </div>
          </section>

          <BMICalculator />

          {/* Dynamic Services Preview */}
          <section className="py-32 bg-background">
             <div className="container mx-auto px-6 text-center mb-20">
                <h2 className="text-7xl md:text-9xl font-bebas leading-none">CURATED <br /> <span className="text-white/20">PROGRAMS</span></h2>
             </div>
             <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="group relative aspect-video overflow-hidden rounded-[2.5rem] glass">
                   <img src="/assets/gallery/Screenshot 2026-03-16 180240.png" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 opacity-50" />
                   <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-black to-transparent">
                      <h3 className="text-5xl font-bebas text-white">Hypertrophy Lab</h3>
                      <Link href="/services" className="text-accent font-bebas text-xl tracking-widest mt-4 inline-block hover:text-white transition-colors">View Deep →</Link>
                   </div>
                </div>
                <div className="group relative aspect-video overflow-hidden rounded-[2.5rem] glass">
                   <img src="/assets/gallery/Screenshot 2026-03-16 180355.png" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 opacity-50" />
                   <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-black to-transparent">
                      <h3 className="text-5xl font-bebas text-white">Conditioning Forge</h3>
                      <Link href="/services" className="text-accent font-bebas text-xl tracking-widest mt-4 inline-block hover:text-white transition-colors">View Deep →</Link>
                   </div>
                </div>
             </div>
          </section>

          <Reviews />

          {/* Global CTA */}
          <section className="py-40 relative">
            <div className="container mx-auto px-6">
              <div className="glass p-20 md:p-32 rounded-[4rem] text-center relative overflow-hidden">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-accent/5 blur-[100px]" />
                 <h2 className="text-7xl md:text-[10vw] font-bebas leading-none mb-12 relative z-10">THE CLOCK <br /> IS <span className="text-accent glow-text">{"TICKING."}</span></h2>
                 <Link href="/register" className="inline-block relative z-10">
                    <button className="bg-accent text-white px-16 py-6 rounded-full font-bebas text-4xl hover:bg-white hover:text-accent transition-all duration-500 glow">
                      Secure My Spot
                    </button>
                 </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
