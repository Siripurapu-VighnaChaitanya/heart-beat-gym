"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, Maximize2, Crown } from "lucide-react";

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const images = [
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581009146145-b5ef03a7401f?auto=format&fit=crop&q=80",
  ];

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white font-outfit">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-24">
            <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-8">
              THE <span className="text-accent underline decoration-white/10 decoration-8">COLLECTION</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
              VISUAL ARTIFACTS OF THE HIGHEST ORDER.
            </p>
          </section>

          <section className="container mx-auto px-6 mb-40">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {images.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -10 }}
                  className="group relative aspect-square overflow-hidden rounded-[3rem] cursor-pointer border border-white/5"
                  onClick={() => setSelectedImg(img)}
                >
                  <img 
                    src={img} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" 
                    alt="Gallery" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-accent text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                      <Maximize2 size={24} />
                    </div>
                  </div>
                  <div className="absolute top-8 right-8 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                     <Crown size={14} className="text-accent/50" />
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
        
        <AnimatePresence>
          {selectedImg && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-10 cursor-zoom-out"
              onClick={() => setSelectedImg(null)}
            >
              <button 
                className="absolute top-10 right-10 text-white hover:text-accent transition-colors"
                onClick={() => setSelectedImg(null)}
              >
                <X size={48} />
              </button>
              <motion.img 
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                src={selectedImg} 
                className="max-w-full max-h-full object-contain rounded-[4rem] border border-accent/20 shadow-2xl" 
                alt="Selected" 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SmoothScroll>
  );
}
