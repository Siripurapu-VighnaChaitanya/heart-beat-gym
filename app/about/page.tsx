"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";

export default function About() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          {/* Header */}
          <section className="container mx-auto px-6 mb-24">
            <h1 className="text-7xl md:text-9xl font-bebas leading-none mb-8">
              THE <span className="text-accent">HEART BEAT</span> <br /> STORY
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl uppercase tracking-widest leading-relaxed">
              Founded in Bengaluru, we've spent years building more than just a gym. We've built a sanctuary for peak performance.
            </p>
          </section>

          {/* Vision/Mission */}
          <section className="bg-secondary py-24 mb-24">
            <div className="container mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                  <h2 className="text-accent text-xl font-medium tracking-[0.5em] uppercase mb-4">Our Mission</h2>
                  <p className="text-3xl font-bebas leading-relaxed">
                    To provide an elite training environment that empowers individuals to push beyond their physical and mental boundaries.
                  </p>
                </div>
                <div>
                  <h2 className="text-accent text-xl font-medium tracking-[0.5em] uppercase mb-4">Our Vision</h2>
                  <p className="text-3xl font-bebas leading-relaxed text-white/50">
                    To become the global benchmark for premium fitness, merging cinematic aesthetics with world-class athletic training.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Stats/Achievements */}
          <section className="container mx-auto px-6 mb-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Elite Members", val: "500+" },
                { label: "Expert Trainers", val: "20+" },
                { label: "Training Programs", val: "50+" },
                { label: "Awards Won", val: "12" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-8 border border-white/5 rounded-2xl bg-black/50">
                  <div className="text-5xl md:text-7xl font-bebas text-accent mb-2">{stat.val}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Story Content */}
          <section className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80" 
                  alt="Gym interior detail" 
                  className="rounded-2xl border border-white/10"
                />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-4xl font-bebas mb-6 leading-tight">Elevating Every <br /> Heartbeat</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  Starting with a small workspace in Yelahanka, Heart Beat Gym has evolved into a movement. We believe that every individual has an untapped reservoir of strength. Our job is to help you find the key to unlock it.
                </p>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Our facility features the latest strength machines, dedicated functional zones, and recovery spaces that feel more like a luxury lounge than a locker room.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
