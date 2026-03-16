"use client";

import Navbar from "@/components/Layout/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Crown, Shield, Zap } from "lucide-react";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        
        <main>
          <Hero />

          {/* Luxury Manifesto Section */}
          <section className="py-40 bg-black relative">
            <div className="container mx-auto px-6">
              <div className="flex flex-col lg:flex-row gap-32 items-center">
                <div className="lg:w-1/2 relative">
                   <div className="absolute -inset-10 border border-accent/20 rounded-[4rem] -z-10" />
                   <img 
                      src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80" 
                      alt="Manifesto" 
                      className="rounded-[3rem] grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl"
                   />
                </div>
                <div className="lg:w-1/2">
                  <span className="text-xs font-outfit font-bold text-accent uppercase tracking-[0.8em] mb-8 block">The Manifesto</span>
                  <h2 className="text-6xl md:text-8xl font-bebas leading-[0.9] text-white mb-10">THE <span className="text-accent underline decoration-white/10 decoration-8">{"GOLD"}</span> STANDARD.</h2>
                  <p className="text-lg font-outfit text-gray-500 leading-relaxed max-w-xl mb-12 uppercase tracking-widest">
                    {"WE DIDN'T JUST BUILD A GYM. WE ARCHITECTED A SYSTEM FOR ASCENSION. Heart Beat Gym is the ultimate intersection of science, luxury, and raw human potential."}
                  </p>
                  <div className="grid grid-cols-2 gap-12">
                    <ManifestoStat label="Facility" value="Pinnacle" />
                    <ManifestoStat label="Coaching" value="Master" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Collection Grid */}
          <section className="py-40 bg-secondary">
            <div className="container mx-auto px-6 mb-24">
               <div className="flex flex-col md:flex-row justify-between items-end gap-10">
                  <h2 className="text-7xl md:text-[8vw] font-bebas leading-none text-white">THE <br /> <span className="text-accent">COLLECTION</span></h2>
                  <Link href="/services" className="group flex items-center gap-4 text-accent font-outfit font-bold uppercase tracking-[0.4em] mb-4">
                     Explore All <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3">
               <CollectionCard 
                  title="Hyper-Trophy" 
                  img="https://images.unsplash.com/photo-1581009146145-b5ef03a7401f?auto=format&fit=crop&q=80" 
                  category="Strength"
               />
               <CollectionCard 
                  title="Aeronautics" 
                  img="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80" 
                  category="Cardio"
                  active
               />
               <CollectionCard 
                  title="Neurogenics" 
                  img="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80" 
                  category="Recovery"
               />
            </div>
          </section>

          {/* CTA Banner */}
          <section className="py-40 bg-black relative overflow-hidden">
             <div className="container mx-auto px-6">
                <div className="relative border border-accent/30 p-24 md:p-32 rounded-[5rem] text-center overflow-hidden">
                   <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 blur-[150px] -z-10" />
                   <Crown className="text-accent mx-auto mb-12" size={80} />
                   <h2 className="text-7xl md:text-[10vw] font-bebas leading-none text-white mb-12">CLAIM YOUR <br /> <span className="text-accent">INHERITANCE.</span></h2>
                   <Link href="/register">
                      <button className="bg-white text-black px-20 py-8 rounded-full font-bebas text-4xl hover:bg-accent hover:text-white transition-all duration-500 shadow-2xl">
                        JOIN THE ELITE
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

function ManifestoStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h4 className="text-4xl font-bebas text-white mb-2">{value}</h4>
      <p className="text-[10px] font-outfit text-accent uppercase tracking-[0.4em]">{label}</p>
    </div>
  );
}

function CollectionCard({ title, img, category, active }: { title: string; img: string; category: string; active?: boolean }) {
  return (
    <div className="relative aspect-[3/4] group overflow-hidden cursor-pointer border-r border-white/5 last:border-0">
      <img 
         src={img} 
         alt={title} 
         className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
      <div className="absolute bottom-12 left-12">
        <span className="text-[10px] font-outfit text-accent uppercase tracking-[0.8em] mb-4 block">{category}</span>
        <h3 className="text-6xl font-bebas text-white uppercase leading-none">{title}</h3>
      </div>
      {active && <div className="absolute top-12 right-12 w-3 h-3 bg-accent rounded-full shadow-[0_0_15px_rgba(212,175,55,1)]" />}
    </div>
  );
}
