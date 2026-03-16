"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Trainers", href: "/trainers" },
  { name: "Pricing", href: "/pricing" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      <div className="container mx-auto px-6 py-6 flex justify-center">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`glass px-8 py-4 rounded-full flex items-center justify-between gap-12 pointer-events-auto transition-all duration-500 shadow-2xl ${
            scrolled ? "bg-black/60 scale-95" : "bg-white/5"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="text-2xl font-bebas tracking-tighter text-white flex items-center gap-2">
            <span className="text-accent glow-text">HEART</span> BEAT
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] font-syne uppercase tracking-[0.3em] font-bold text-gray-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/register"
              className="bg-accent text-white px-6 py-2 rounded-full font-bebas text-lg hover:bg-white hover:text-accent transition-all duration-300 glow"
            >
              Join
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[60] flex flex-col items-center justify-center gap-10 pointer-events-auto md:hidden"
          >
            <button className="absolute top-10 right-10 text-white" onClick={() => setIsOpen(false)}>
              <X size={40} />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-5xl font-bebas tracking-widest hover:text-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/register"
              className="bg-accent text-white px-12 py-5 rounded-full font-bebas text-3xl glow"
              onClick={() => setIsOpen(false)}
            >
              Join Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
