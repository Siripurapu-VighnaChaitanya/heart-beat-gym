"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { addDocument } from "@/lib/firestore";
import { MapPin, Phone, Mail, Instagram, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await addDocument("contacts", formData);
      setFormData({ name: "", email: "", phone: "", message: "" });
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("idle");
    }
  };

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="container mx-auto px-6 mb-24">
            <h1 className="text-7xl md:text-9xl font-bebas mb-8">GET IN <span className="text-accent">TOUCH</span></h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl uppercase tracking-widest leading-relaxed">
              HAVE QUESTIONS? WANT TO BOOK A TOUR? DROP US A MESSAGE OR VISIT OUR FACILITY.
            </p>
          </section>

          <section className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div className="bg-secondary p-12 rounded-[2.5rem] border border-white/5">
                <h3 className="text-4xl font-bebas mb-8 tracking-tight">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone</label>
                      <input 
                        type="tel" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Message</label>
                    <textarea 
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all resize-none"
                      required
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-accent text-white py-5 rounded-full font-bebas text-3xl uppercase tracking-widest hover:bg-white hover:text-accent transition-all duration-300 disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending..." : status === "success" ? "Message Sent!" : "Submit Now"}
                  </button>
                </form>
              </div>

              {/* Info and Map */}
              <div className="flex flex-col gap-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-secondary/50 p-8 rounded-2xl border border-white/5">
                    <MapPin className="text-accent mb-4" size={32} />
                    <h4 className="text-2xl font-bebas mb-2 uppercase">Location</h4>
                    <p className="text-gray-400 leading-relaxed text-sm">3Floor 3 Road, Amrutha Varshini, 325, Yelahanka, Bengaluru</p>
                  </div>
                  <div className="bg-secondary/50 p-8 rounded-2xl border border-white/5">
                    <Phone className="text-accent mb-4" size={32} />
                    <h4 className="text-2xl font-bebas mb-2 uppercase">Contact Info</h4>
                    <p className="text-gray-400 leading-relaxed text-sm">09060944455<br />contact@heartbeatgym.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                   <a href="https://wa.me/919060944455" target="_blank" className="flex-1 bg-[#25D366] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bebas text-2xl tracking-widest hover:brightness-110 transition-all">
                    <MessageCircle size={28} /> WhatsApp
                  </a>
                  <a href="#" className="flex-1 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white py-4 rounded-xl flex items-center justify-center gap-3 font-bebas text-2xl tracking-widest hover:brightness-110 transition-all">
                    <Instagram size={28} /> Instagram
                  </a>
                </div>

                {/* Google Map Embed */}
                <div className="flex-grow min-h-[300px] rounded-3xl overflow-hidden grayscale contrast-125 border border-white/5">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1159.204554625!2d77.587!3d13.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA2JzAwLjAiTiA3N8KwMzUnMTMuMiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
