"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import BMICalculator from "@/components/BMICalculator";
import Reviews from "@/components/Reviews";
import { MoveRight, Zap, Target, UserCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main>
          <Hero />

          {/* About Preview */}
          <section className="py-24 bg-black">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group">
                  <div className="absolute inset-0 bg-accent/20 mix-blend-overlay group-hover:bg-transparent transition-all duration-700" />
                  <img 
                    src="/assets/gallery/Screenshot 2026-03-16 180705.png" 
                    alt="Gym interior" 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80";
                    }}
                  />
                </div>
                <div>
                  <h2 className="text-accent text-xl font-medium tracking-[0.5em] uppercase mb-4">About the Gym</h2>
                  <h3 className="text-5xl md:text-7xl font-bebas mb-8 leading-tight">
                    Where Champions Are <span className="text-white/50">Forged</span>
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">
                    Heart Beat Gym is more than just a place to sweat. It's a premium fitness destination designed for those who demand excellence. With state-of-the-art equipment and a professional atmosphere, we help you break through your limits.
                  </p>
                  <Link href="/about" className="group flex items-center gap-4 text-white font-bebas text-2xl tracking-widest hover:text-accent transition-colors">
                    Our Story <MoveRight className="group-hover:translate-x-3 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Features / Services Preview */}
          <section className="py-24 bg-secondary">
            <div className="container mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-accent text-xl font-medium tracking-[0.5em] uppercase mb-4">Our Expertise</h2>
                <h3 className="text-5xl md:text-7xl font-bebas">Unleash Your Potential</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { icon: <Zap className="text-accent" size={40} />, title: "Strength", desc: "Build explosive power with our elite strength programs." },
                  { icon: <Target className="text-accent" size={40} />, title: "Endurance", desc: "Push your cardiovascular limits with high-intensity training." },
                  { icon: <UserCheck className="text-accent" size={40} />, title: "Personal Training", desc: "Get specialized guidance tailored precisely to your goals." },
                ].map((feature, i) => (
                  <div key={i} className="bg-black/50 p-10 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 group">
                    <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
                    <h4 className="text-3xl font-bebas mb-4 group-hover:text-accent transition-colors">{feature.title}</h4>
                    <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* BMI Calculator Section */}
          <BMICalculator />

          {/* Reviews Section */}
          <Reviews />

          {/* Call to Action */}
          <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
               <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c64b52d3?auto=format&fit=crop&q=80" 
                alt="Gym Background" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            </div>
            
            <div className="container mx-auto px-6 relative z-10">
              <div className="max-w-3xl">
                <h3 className="text-6xl md:text-8xl font-bebas mb-8">Ready to <br />Transform?</h3>
                <p className="text-xl text-gray-300 mb-10 uppercase tracking-widest">Limited memberships available this month. Join the elite squad today.</p>
                <Link href="/register" className="inline-block bg-accent text-white px-12 py-5 rounded-full font-bebas text-3xl hover:bg-white hover:text-accent transition-all duration-300 shadow-[0_0_30px_rgba(255,46,0,0.5)]">
                  Start Your Journey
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
