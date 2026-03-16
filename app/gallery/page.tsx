"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const images = [
  "Screenshot 2026-03-16 170850.png",
  "Screenshot 2026-03-16 171059.png",
  "Screenshot 2026-03-16 171241.png",
  "Screenshot 2026-03-16 175951.png",
  "Screenshot 2026-03-16 180021.png",
  "Screenshot 2026-03-16 180039.png",
  "Screenshot 2026-03-16 180054.png",
  "Screenshot 2026-03-16 180114.png",
  "Screenshot 2026-03-16 180131.png",
  "Screenshot 2026-03-16 180145.png",
  "Screenshot 2026-03-16 180203.png",
  "Screenshot 2026-03-16 180212.png",
  "Screenshot 2026-03-16 180228.png",
  "Screenshot 2026-03-16 180240.png",
  "Screenshot 2026-03-16 180257.png",
  "Screenshot 2026-03-16 180310.png",
  "Screenshot 2026-03-16 180326.png",
  "Screenshot 2026-03-16 180339.png",
  "Screenshot 2026-03-16 180355.png",
  "Screenshot 2026-03-16 180408.png",
  "Screenshot 2026-03-16 180450.png",
  "Screenshot 2026-03-16 180500.png",
  "Screenshot 2026-03-16 180524.png",
  "Screenshot 2026-03-16 180553.png",
  "Screenshot 2026-03-16 180619.png",
  "Screenshot 2026-03-16 180631.png",
  "Screenshot 2026-03-16 180645.png",
  "Screenshot 2026-03-16 180705.png"
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="container mx-auto px-6 mb-16">
            <h1 className="text-7xl md:text-9xl font-bebas mb-8">GYM <span className="text-accent">GALLERY</span></h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl uppercase tracking-widest leading-relaxed">
              VISUAL PROOF OF STRENGTH. OUR FACILITY IS DESIGNED FOR MAXIMUM PERFORMANCE AND CINEMATIC VIBES.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {images.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group border border-white/5"
                  onClick={() => setSelectedImg(img)}
                >
                  <img 
                    src={`/assets/gallery/${img}`} 
                    alt="Gym Gallery" 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="text-white font-bebas text-2xl tracking-widest bg-black/50 px-6 py-2 rounded-full backdrop-blur-sm">View Full</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImg && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 md:p-12"
              onClick={() => setSelectedImg(null)}
            >
              <button 
                className="absolute top-8 right-8 text-white hover:text-accent transition-colors"
                onClick={() => setSelectedImg(null)}
              >
                <X size={48} />
              </button>
              <motion.img 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                src={`/assets/gallery/${selectedImg}`} 
                alt="Full preview" 
                className="max-w-full max-h-full rounded-xl shadow-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
