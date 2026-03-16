"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Crown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Trainers", href: "/trainers" },
    { name: "Pricing", href: "/pricing" },
    { name: "Gallery", href: "/gallery" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 px-6 py-8 flex justify-center">
      <motion.div 
        animate={{ 
          width: scrolled ? "90%" : "100%",
          backgroundColor: scrolled ? "rgba(0, 0, 0, 0.8)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
          border: scrolled ? "1px solid rgba(212, 175, 55, 0.3)" : "1px solid transparent",
          padding: scrolled ? "1rem 2rem" : "0.5rem 0rem"
        }}
        className="container max-w-7xl flex items-center justify-between rounded-full transition-all duration-500"
      >
        <Link href="/" className="flex items-center gap-3">
          <Crown className="text-accent" size={32} />
          <span className="text-2xl font-bebas tracking-[0.2em] text-white">HEART BEAT</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-outfit font-bold uppercase tracking-[0.4em] text-gray-400 hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/register">
            <button className="bg-accent text-black px-8 py-3 rounded-full font-bebas text-lg hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              JOIN THE VAULT
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-black z-[60] flex flex-col items-center justify-center p-10"
          >
            <button className="absolute top-10 right-10 text-white" onClick={() => setIsOpen(false)}>
              <X size={40} />
            </button>
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bebas tracking-widest text-white hover:text-accent"
                >
                  {link.name}
                </Link>
              ))}
              <Link href="/register" onClick={() => setIsOpen(false)}>
                <button className="bg-accent text-black px-12 py-5 rounded-full font-bebas text-3xl mt-10">
                  JOIN THE VAULT
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
