"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Link from "next/link";
import { Zap, Target, UserCheck, Flame, Dumbbell, Apple } from "lucide-react";

const services = [
  {
    icon: <Dumbbell size={48} />,
    title: "Strength Training",
    description: "Build muscle mass and bone density with our comprehensive strength programs using elite Hammer Strength equipment.",
    color: "accent"
  },
  {
    icon: <Flame size={48} />,
    title: "Weight Loss",
    description: "Torch calories and shed fat with high-intensity metabolic conditioning designed by expert exercise physiologists.",
    color: "accent"
  },
  {
    icon: <UserCheck size={48} />,
    title: "Personal Training",
    description: "1-on-1 coaching that holds you accountable and ensures you're moving with perfect technique for maximum results.",
    color: "accent"
  },
  {
    icon: <Target size={48} />,
    title: "Cardio Training",
    description: "Improve heart health and endurance with our variety of cardio zones featuring Wattbikes and Curved Treadmills.",
    color: "white/50"
  },
  {
    icon: <Zap size={48} />,
    title: "Functional Fitness",
    description: "Train for real-world life and sport with our dedicated functional zone including sled tracks and battle ropes.",
    color: "white/50"
  },
  {
    icon: <Apple size={48} />,
    title: "Nutrition Guidance",
    description: "Fuel your performance with customized nutrition plans that complement your training and fit your lifestyle.",
    color: "white/50"
  }
];

export default function Services() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="container mx-auto px-6 mb-24 text-center">
            <h1 className="text-7xl md:text-9xl font-bebas mb-8">ELITE <span className="text-accent">SERVICES</span></h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto uppercase tracking-widest leading-relaxed">
              PRO-LEVEL PROGRAMS TAILORED FOR THOSE WHO PURSUE EXCELLENCE EVERY SINGLE DAY.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <div 
                  key={i} 
                  className={`group relative p-12 rounded-3xl border border-white/5 bg-secondary overflow-hidden transition-all duration-500 hover:border-accent/40`}
                >
                  <div className="absolute top-0 right-0 p-8 text-white/5 transform group-hover:scale-110 group-hover:text-accent/10 transition-all duration-500">
                    {service.icon}
                  </div>
                  
                  <div className={`mb-8 text-${service.color} transform group-hover:-translate-y-2 transition-transform duration-500`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-4xl font-bebas mb-6 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed text-lg mb-8">
                    {service.description}
                  </p>
                  
                  <Link href="/contact" className="inline-block">
                    <button className="text-white font-bebas text-xl tracking-widest flex items-center gap-3 border-b border-accent/30 pb-1 group-hover:border-accent transition-all">
                      Learn More <span className="group-hover:translate-x-2 transition-transform">→</span>
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Banner */}
          <section className="container mx-auto px-6 mt-32">
            <div className="bg-accent p-12 md:p-24 rounded-[3rem] text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full bg-black/10 mix-blend-overlay" />
               <h2 className="text-5xl md:text-8xl font-bebas relative z-10 mb-8">Don't Know <br /> Where to Start?</h2>
               <p className="text-xl md:text-2xl font-medium relative z-10 mb-12 uppercase tracking-widest opacity-90">Book a free consultation with our head coach today.</p>
               <Link href="/contact" className="relative z-10">
                 <button className="bg-white text-accent px-12 py-5 rounded-full font-bebas text-3xl relative z-10 hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105">
                   Contact Us Now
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
