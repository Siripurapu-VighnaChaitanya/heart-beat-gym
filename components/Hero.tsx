"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { ArrowRight, Trophy } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 100,
        opacity: 0,
        duration: 2,
        stagger: 0.3,
        ease: "power4.out"
      });

      gsap.from(".hero-cta", {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        delay: 1.5,
        ease: "back.out(1.7)"
      });

      // Gold dust effect simulation via parallax
      gsap.to(".gold-dust", {
        y: -100,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-32">
      {/* Luxurious Visuals */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" 
          alt="Luxury Gym" 
          className="w-full h-full object-cover opacity-60 scale-105"
        />
        {/* Animated Dust Particles */}
        <div className="gold-dust absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-20 pointer-events-none" />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <div ref={textRef} className="max-w-6xl mx-auto">
          <motion.div className="flex items-center justify-center gap-6 mb-12 hero-line">
             <div className="h-px w-20 bg-accent/50" />
             <Trophy className="text-accent" size={24} />
             <span className="text-xs font-outfit font-bold text-accent uppercase tracking-[1em]">The Prestige Collection</span>
             <div className="h-px w-20 bg-accent/50" />
          </motion.div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bebas leading-[0.85] text-white hero-line uppercase">
            ARCHITECTS OF <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent">SUPREMACY.</span>
          </h1>

          <p className="mt-12 text-lg md:text-2xl font-outfit text-gray-400 max-w-3xl mx-auto uppercase tracking-[0.4em] font-bold leading-relaxed hero-line">
            BEYOND FITNESS. AN EXCLUSIVE SANCTUARY FOR THOSE WHO DEMAND THE ZENITH OF HUMAN PERFORMANCE.
          </p>

          <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-10 hero-cta">
            <Link href="/register">
              <button className="group bg-accent text-black px-16 py-6 rounded-full font-bebas text-3xl hover:bg-white transition-all flex items-center gap-6 shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                ASCEND NOW <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </Link>
            <Link href="/services">
              <button className="px-16 py-6 rounded-full border border-white/10 text-white font-bebas text-3xl hover:bg-white/5 transition-all">
                VIEW PROGRAMS
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Luxury Border Accent */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
      <div className="absolute top-1/2 left-0 w-px h-64 bg-gradient-to-b from-transparent via-accent to-transparent opacity-30" />
      <div className="absolute top-1/2 right-0 w-px h-64 bg-gradient-to-b from-transparent via-accent to-transparent opacity-30" />
    </section>
  );
}
