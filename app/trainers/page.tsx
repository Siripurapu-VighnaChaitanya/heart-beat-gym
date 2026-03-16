"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getDocuments } from "@/lib/firestore";
import { motion } from "framer-motion";
import Link from "next/link";

const fallbackTrainers = [
  { id: "1", name: "Vikram Singh", specialization: "Pro Bodybuilding", experience: "12 Years", photo: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80" },
  { id: "2", name: "Ananya Rao", specialization: "Functional Fitness", experience: "8 Years", photo: "https://images.unsplash.com/photo-1548690312-e3b507d17a47?auto=format&fit=crop&q=80" },
  { id: "3", name: "Rahul Sharma", specialization: "CrossFit Coach", experience: "6 Years", photo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" },
];

export default function Trainers() {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const data = await getDocuments("trainers");
        setTrainers(data.length > 0 ? data : fallbackTrainers);
      } catch (error) {
        console.error("Error fetching trainers:", error);
        setTrainers(fallbackTrainers);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="container mx-auto px-6 mb-24">
            <h1 className="text-7xl md:text-9xl font-bebas mb-8 text-center md:text-left">THE <span className="text-accent">ELITE</span> GUARDS</h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl uppercase tracking-widest leading-relaxed">
              MEET THE ARCHITECTS OF TRANSFORMATION. OUR CERTIFIED TRAINERS ARE HERE TO PUSH YOU BEYOND YOUR LIMITS.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {trainers.map((trainer, i) => (
                <motion.div 
                  key={trainer.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-3xl border border-white/5 bg-secondary aspect-[3/4]"
                >
                  <img 
                    src={trainer.photo} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80"; // Reliable fallback
                    }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-end mb-4">
                      <div>
                        <h3 className="text-4xl font-bebas mb-1 uppercase tracking-tight">{trainer.name}</h3>
                        <p className="text-accent font-medium tracking-widest uppercase text-sm">{trainer.specialization}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs uppercase text-gray-400 tracking-tighter mb-1">Experience</p>
                        <p className="text-xl font-bebas">{trainer.experience}</p>
                      </div>
                    </div>
                    
                    <Link href="/contact" className="w-full">
                      <button className="w-full py-4 bg-white text-black font-bebas text-xl uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        Book Session
                      </button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
