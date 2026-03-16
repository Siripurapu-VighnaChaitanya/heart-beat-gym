"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getDocuments } from "@/lib/firestore";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

const fallbackTrainers = [
  { id: "1", name: "Vikram Singh", specialization: "Morphology Lab", experience: "12 Yrs", photo: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80" },
  { id: "2", name: "Ananya Rao", specialization: "Biostatistician", experience: "8 Yrs", photo: "https://images.unsplash.com/photo-1548690312-e3b507d17a47?auto=format&fit=crop&q=80" },
  { id: "3", name: "Rahul Sharma", specialization: "Conditioning Lead", experience: "6 Yrs", photo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" },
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
        setTrainers(fallbackTrainers);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="text-8xl md:text-[12vw] font-bebas leading-[0.85] mb-8">
                THE <span className="text-accent glow-text">{"ELITE"}</span> <br /> GUARDS
              </h1>
              <div className="flex flex-col md:flex-row gap-12 justify-between items-end">
                <p className="text-lg md:text-2xl font-syne text-gray-500 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
                  NOT JUST COACHES. ARCHITECTS OF THE HUMAN FORM.
                </p>
                <div className="flex items-center gap-6 pb-2">
                   <span className="text-xs font-syne font-bold uppercase tracking-widest text-white/20">Discovery</span>
                   <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center animate-bounce">
                      <ArrowDown size={16} />
                   </div>
                </div>
              </div>
            </motion.div>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
              {trainers.map((trainer, i) => (
                <motion.div 
                  key={trainer.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-[3rem] border border-white/5 bg-secondary relative">
                    <img 
                      src={trainer.photo} 
                      alt={trainer.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?auto=format&fit=crop&q=80";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                    
                    <div className="absolute bottom-10 left-10 right-10">
                        <span className="text-[10px] font-syne font-bold text-accent uppercase tracking-widest mb-2 block">{trainer.specialization}</span>
                        <h3 className="text-5xl font-bebas text-white mb-6 leading-tight">{trainer.name}</h3>
                        
                        <div className="flex justify-between items-center border-t border-white/10 pt-6 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                           <div>
                              <p className="text-[8px] font-syne uppercase tracking-widest text-gray-500 mb-1">Tenure</p>
                              <p className="font-bebas text-2xl tracking-widest">{trainer.experience}</p>
                           </div>
                           <Link href="/contact">
                              <button className="bg-white text-black px-6 py-2 rounded-full font-bebas text-lg hover:bg-accent hover:text-white transition-all glow">
                                Secure Blueprint
                              </button>
                           </Link>
                        </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <div className="mt-40 text-center container mx-auto px-6">
             <div className="inline-block glass px-12 py-8 rounded-[3rem]">
                <p className="text-gray-500 font-syne text-xs uppercase tracking-[0.4em] mb-4 font-bold">Vetting Status</p>
                <div className="flex gap-4 items-center">
                   <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                   <p className="text-white font-bebas text-2xl tracking-[0.2em]">ALL GUARDS ARE ISO-9001 CERTIFIED PERFORMERS</p>
                </div>
             </div>
          </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
