"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 208;

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/assets/hero-frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) setIsLoaded(true);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(0);
    };

    const renderFrame = (index: number) => {
      if (images[index]) {
        const img = images[index];
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    window.addEventListener("resize", setCanvasSize);
    setCanvasSize();

    const sequence = { frame: 0 };
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        scrub: 1.5, // Smoother scrub
        pin: true,
      },
    });

    tl.to(sequence, {
      frame: FRAME_COUNT - 1,
      snap: "frame",
      ease: "none",
      onUpdate: () => renderFrame(Math.round(sequence.frame)),
    });

    tl.to(".hero-overlay", { opacity: 0.9, ease: "none" }, 0);
    tl.to(".hero-content", { y: -100, scale: 1.1, opacity: 0, ease: "none" }, 0.5);

    return () => {
      window.removeEventListener("resize", setCanvasSize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [isLoaded, images]);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black z-[100]">
          <div className="flex flex-col items-center">
            <h2 className="text-6xl font-bebas text-white glow-text animate-pulse mb-8">HEART BEAT</h2>
            <div className="w-80 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-accent glow"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-4 text-[10px] font-syne uppercase tracking-[0.8em] text-accent font-bold">Initializing Performance</p>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="block w-full h-full object-cover opacity-40 hero-canvas" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background hero-overlay" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center hero-content pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto"
        >
          <h1 className="text-[12vw] md:text-[8vw] font-bebas leading-[0.85] mb-8 text-white">
            PRACTICE <br /> 
            <span className="text-accent glow-text">PERFECTION</span>
          </h1>
          
          <p className="text-sm md:text-lg font-syne text-gray-400 max-w-lg mx-auto mb-12 tracking-[0.4em] uppercase font-bold leading-relaxed">
            The elite sanctuary for those who refuse to be ordinary.
          </p>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <Link href="/register" className="group relative glass px-12 py-5 rounded-full font-bebas text-3xl transition-all duration-500 hover:scale-105 active:scale-95">
              <span className="relative z-10 text-white group-hover:text-accent transition-colors">Join Elite</span>
              <div className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-100 transition-opacity rounded-full -z-10 blur-xl scale-110" />
            </Link>
            <Link href="/pricing" className="text-xl font-bebas tracking-widest text-white/50 hover:text-white transition-all group flex items-center gap-4">
              Explore Plans 
              <span className="w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-accent transition-all duration-500" />
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <p className="text-[10px] font-syne uppercase tracking-[1em] text-white/20">Scroll</p>
        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-20 bg-gradient-to-b from-accent to-transparent" 
        />
      </div>
    </section>
  );
}
