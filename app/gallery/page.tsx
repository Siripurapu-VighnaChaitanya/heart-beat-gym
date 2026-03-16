"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";

const images = [
  "Screenshot 2026-03-16 170850.png",
  "Screenshot 2026-03-16 171059.png",
  "Screenshot 2026-03-16 171241.png",
  "Screenshot 2026-03-16 175951.png",
  "Screenshot 2026-03-16 180021.png",
  "Screenshot 2026-03-16 180039.png",
  "Screenshot 2026-03-16 180054.png",
  "Screenshot 2026-03-16 180114.png",
];

export default function Gallery() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-24">
            <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-8">
              CURATED <br /> <span className="text-white/20">{"COLLECTION"}</span>
            </h1>
            <p className="text-lg md:text-2xl font-syne text-gray-500 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
              VISUAL ARTIFACTS OF THE HIGHEST ORDER.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10">
              {images.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="relative overflow-hidden rounded-[2.5rem] cursor-pointer group glass"
                  onClick={() => setSelectedImg(img)}
                >
                  <img 
                    src={`/assets/gallery/${img}`} 
                    alt="Gym Gallery" 
                    className="w-full h-auto object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full glass flex items-center justify-center">
                       <Maximize2 size={24} />
                    </div>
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
              className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-2xl flex items-center justify-center p-6"
              onClick={() => setSelectedImg(null)}
            >
              <button 
                className="absolute top-10 right-10 text-white hover:text-accent transition-colors"
                onClick={() => setSelectedImg(null)}
              >
                <X size={48} />
              </button>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <img 
                  src={`/assets/gallery/${selectedImg}`} 
                  alt="Full preview" 
                  className="max-w-full max-h-[85vh] rounded-[3rem] shadow-[0_0_100px_rgba(255,31,31,0.2)] border border-white/5"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
