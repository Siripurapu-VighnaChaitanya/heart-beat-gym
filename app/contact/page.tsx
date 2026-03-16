"use client";

import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, Clock, Crown } from "lucide-react";

export default function Contact() {
  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white font-outfit">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32">
            <h1 className="text-8xl md:text-[10vw] font-bebas leading-[0.85] mb-8">
              INITIATE <br /> <span className="text-accent underline decoration-white/10 decoration-8">RELATIONS.</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-400 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
              OPEN LINES TO THE ELITE FACILITY.
            </p>
          </section>

          <section className="container mx-auto px-6 mb-40">
            <div className="flex flex-col lg:flex-row gap-24">
              
              {/* Form */}
              <div className="lg:w-2/3">
                <div className="bg-secondary p-12 md:p-20 rounded-[4rem] relative overflow-hidden border border-white/5">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px]" />
                   <h2 className="text-5xl font-bebas mb-16 uppercase">Transmission <span className="text-accent">Form</span></h2>
                   
                   <form className="space-y-12">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <FloatingInput label="Your Identity" placeholder="Vikram" />
                        <FloatingInput label="Electronic Mail" placeholder="hq@mail.com" />
                     </div>
                     <FloatingInput label="Protocol Subject" placeholder="Membership Inquiry" />
                     <div>
                        <label className="block text-[10px] font-bold text-accent uppercase tracking-[1em] mb-4">Transcript</label>
                        <textarea 
                          rows={6}
                          className="w-full bg-black/50 border border-white/5 rounded-3xl p-6 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest placeholder:text-gray-800 resize-none"
                          placeholder="State your objective..."
                        />
                     </div>
                     <button className="w-full py-8 rounded-full bg-accent text-black font-bebas text-3xl hover:bg-white transition-all flex items-center justify-center gap-6 shadow-2xl">
                        TRANSMIT DATA <Send size={24} />
                     </button>
                   </form>
                </div>
              </div>

              {/* Info Column */}
              <div className="lg:w-1/3 flex flex-col gap-10">
                 <ContactCard 
                    icon={<Crown className="text-accent" />}
                    title="THE SANCTUARY"
                    lines={["3rd Floor, Amrutha Varshini,", "Yelahanka, Bengaluru-560064"]}
                 />
                 <ContactCard 
                    icon={<Phone className="text-accent" />}
                    title="DIRECT LINE"
                    lines={["+91 90609 44455", "Available 24/7"]}
                 />
                 <ContactCard 
                    icon={<Clock className="text-accent" />}
                    title="OPERATIONAL"
                    lines={["MON - SAT: 05:00 - 22:00", "SUN: 07:00 - 14:00"]}
                 />
              </div>

            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}

function FloatingInput({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="block text-[10px] font-bold text-accent uppercase tracking-[1em] mb-4">{label}</label>
      <input 
        type="text" 
        className="w-full bg-black/50 border border-white/5 rounded-full px-8 py-4 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest placeholder:text-gray-800"
        placeholder={placeholder}
      />
    </div>
  );
}

function ContactCard({ icon, title, lines }: { icon: any; title: string; lines: string[] }) {
  return (
    <div className="border border-white/5 p-12 rounded-[3.5rem] bg-black hover:border-accent/30 transition-all group">
       <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-accent group-hover:text-black transition-all">
          {icon}
       </div>
       <h4 className="text-2xl font-bebas tracking-widest text-white mb-4">{title}</h4>
       <div className="space-y-2">
          {lines.map((line, i) => (
             <p key={i} className="text-gray-500 text-xs uppercase tracking-widest leading-relaxed">{line}</p>
          ))}
       </div>
    </div>
  );
}
