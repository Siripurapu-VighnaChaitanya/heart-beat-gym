"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { addDocument } from "@/lib/firestore";
import { Mail, MapPin, Phone, Send, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDocument("contacts", formData);
      alert("Transmission Received. Our performance leads will contact you shortly.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      alert("Connection Error. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-background text-white font-syne">
        <Navbar />
        
        <main className="pt-40 pb-24">
          <section className="container mx-auto px-6 mb-32">
            <h1 className="text-8xl md:text-[10vw] font-bebas leading-[0.85] mb-8">
              INITIATE <br /> <span className="text-accent glow-text">{"RELATIONS."}</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-500 max-w-2xl uppercase tracking-[0.4em] font-bold leading-relaxed">
              OPEN LINES TO THE ELITE FACILITY.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
              {/* Info Column */}
              <div className="space-y-16">
                 <div>
                    <h3 className="text-4xl font-bebas mb-12 tracking-wide uppercase">The Hub</h3>
                    <div className="space-y-12">
                       <div className="flex gap-10 items-center group">
                          <div className="w-16 h-16 rounded-full glass flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                             <MapPin size={24} />
                          </div>
                          <div>
                             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Geolocation</p>
                             <p className="text-xl font-bebas tracking-widest">3Floor 3 Road, Bengaluru - 560064</p>
                          </div>
                       </div>
                       <div className="flex gap-10 items-center group">
                          <div className="w-16 h-16 rounded-full glass flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                             <Phone size={24} />
                          </div>
                          <div>
                             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Direct Line</p>
                             <p className="text-xl font-bebas tracking-widest">09060944455</p>
                          </div>
                       </div>
                       <div className="flex gap-10 items-center group">
                          <div className="w-16 h-16 rounded-full glass flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                             <Mail size={24} />
                          </div>
                          <div>
                             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Electronic Mail</p>
                             <p className="text-xl font-bebas tracking-widest">hq@heartbeatgym.com</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Map Placeholder with premium styling */}
                 <div className="w-full h-80 rounded-[3rem] overflow-hidden glass border border-white/10 group grayscale hover:grayscale-0 transition-all duration-1000 relative">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1134.423163351!2d77.5937965683457!3d13.090332841662998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae19000a6f4455%3A0x8f2d572e42e059f!2sHeart%20Beat%20Gym!5e0!3m2!1sen!2sin!4v1710595231234!5m2!1sen!2sin"
                      className="w-full h-full border-0 absolute inset-0 opacity-40 group-hover:opacity-80 transition-opacity"
                      loading="lazy"
                    ></iframe>
                 </div>
              </div>

              {/* Form Column */}
              <div className="glass p-12 md:p-20 rounded-[4rem] relative overflow-hidden self-start">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -z-10" />
                 <h3 className="text-5xl font-bebas mb-12 tracking-tighter">Transmission</h3>
                 <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                       <div className="relative group">
                          <input 
                            type="text" 
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm tracking-widest font-bold placeholder:text-white/10"
                            placeholder="Full Name"
                          />
                       </div>
                       <div className="relative group">
                          <input 
                            type="email" 
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm tracking-widest font-bold placeholder:text-white/10"
                            placeholder="Email Address"
                          />
                       </div>
                    </div>
                    <div className="relative group">
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm tracking-widest font-bold placeholder:text-white/10"
                          placeholder="Contact Number"
                        />
                    </div>
                    <div className="relative group">
                        <textarea 
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm tracking-widest font-bold placeholder:text-white/10 resize-none"
                          placeholder="Your Objective"
                        />
                    </div>
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-6 rounded-full bg-white text-black font-bebas text-3xl uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-500 glow flex items-center justify-center gap-6"
                    >
                      {loading ? "Transmitting..." : <>Send Message <Send size={24} /></>}
                    </button>
                 </form>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
