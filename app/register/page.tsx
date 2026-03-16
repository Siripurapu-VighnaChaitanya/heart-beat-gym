"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { registerUser } from "@/lib/auth";
import { addDocument } from "@/lib/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, Crown, Shield, Target } from "lucide-react";

export default function Register() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", phone: "", age: "", gender: "Male",
    plan: "Prestige", goal: "Hypertrophy"
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await registerUser(formData.email, formData.password);
      await addDocument("members", { ...formData, uid: userCredential.user.uid, registrationDate: new Date().toISOString() });
      setStep(3);
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen bg-black text-white font-outfit">
        <Navbar />
        
        <main className="pt-40 pb-24 flex items-center justify-center">
           <div className="container mx-auto px-6 max-w-4xl">
              <div className="bg-secondary p-12 md:p-24 rounded-[5rem] relative overflow-hidden border border-white/5">
                 <div className="absolute top-0 left-0 w-full h-full bg-accent/5 blur-[120px] -z-10" />
                 
                 <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div 
                        key="step1"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-16"
                      >
                         <div className="text-center">
                            <span className="text-[10px] font-bold text-accent uppercase tracking-[1em] mb-4 block">Stage 01</span>
                            <h2 className="text-6xl md:text-8xl font-bebas mb-6 uppercase">Identity <br /> <span className="text-accent underline decoration-white/10">Genesis</span></h2>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <InputField label="Name of Citizen" placeholder="Vikram" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} />
                            <InputField label="Electronic Mail" placeholder="hq@mail.com" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} />
                            <InputField label="Secure Key" placeholder="••••••••" type="password" value={formData.password} onChange={(v) => setFormData({...formData, password: v})} />
                            <InputField label="Comm-Line" placeholder="+91 0000 0000" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} />
                         </div>

                         <button onClick={() => setStep(2)} className="w-full py-8 rounded-full bg-white text-black font-bebas text-4xl uppercase tracking-widest hover:bg-accent transition-all duration-500 shadow-2xl flex items-center justify-center gap-6">
                            Next Stage <ChevronRight size={40} />
                         </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                       <motion.div 
                        key="step2"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-16"
                      >
                         <div className="text-center">
                            <span className="text-[10px] font-bold text-accent uppercase tracking-[1em] mb-4 block">Stage 02</span>
                            <h2 className="text-6xl md:text-8xl font-bebas mb-6 uppercase">Objective <br /> <span className="text-accent underline decoration-white/10">Matrix</span></h2>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <SelectField label="Performance Tier" options={["Essential", "Prestige", "Sovereign"]} value={formData.plan} onChange={(v) => setFormData({...formData, plan: v})} />
                            <SelectField label="Active Objective" options={["Hypertrophy", "Fat Loss", "Athleticism", "Health"]} value={formData.goal} onChange={(v) => setFormData({...formData, goal: v})} />
                            <InputField label="Physical Age" placeholder="24" value={formData.age} onChange={(v) => setFormData({...formData, age: v})} />
                            <SelectField label="Physiology" options={["Male", "Female", "Other"]} value={formData.gender} onChange={(v) => setFormData({...formData, gender: v})} />
                         </div>

                         <div className="flex flex-col md:flex-row gap-8">
                            <button onClick={() => setStep(1)} className="md:w-1/3 py-8 rounded-full border border-white/10 font-bebas text-3xl uppercase tracking-widest hover:bg-white/5 transition-all text-gray-500">
                                BACK
                            </button>
                            <button onClick={handleRegister} disabled={loading} className="md:w-2/3 py-8 rounded-full bg-accent text-black font-bebas text-4xl uppercase tracking-widest hover:bg-white transition-all duration-500 shadow-2xl">
                                {loading ? "INITIALIZING..." : "FINALIZE CONTRACT"}
                            </button>
                         </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div 
                        key="step3"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center py-12"
                      >
                         <div className="w-40 h-40 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-12 text-accent shadow-[0_0_50px_rgba(212,175,55,0.2)]">
                            <Crown size={80} />
                         </div>
                         <h2 className="text-8xl font-bebas mb-8 leading-none uppercase">Access <br /> <span className="text-accent">GRANTED</span></h2>
                         <p className="text-xl text-gray-400 uppercase tracking-widest leading-relaxed mb-16">
                            Welcome to the Elite. Your record is now part of the Sanctuary.
                         </p>
                         <button onClick={() => window.location.href = "/"} className="bg-white text-black px-20 py-8 rounded-full font-bebas text-4xl hover:bg-accent transition-all duration-500">
                            ENTER THE VAULT
                         </button>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>
           </div>
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}

function InputField({ label, placeholder, type = "text", value, onChange }: { label: string, placeholder: string, type?: string, value: string, onChange: (v: string) => void }) {
    return (
        <div>
            <label className="block text-[10px] font-bold text-accent uppercase tracking-[0.8em] mb-4">{label}</label>
            <input 
              type={type} 
              required
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-black/50 border-b border-white/10 py-4 outline-none focus:border-accent transition-all uppercase text-sm font-bold tracking-widest placeholder:text-gray-800"
            />
        </div>
    );
}

function SelectField({ label, options, value, onChange }: { label: string, options: string[], value: string, onChange: (v: string) => void }) {
    return (
        <div>
            <label className="block text-[10px] font-bold text-accent uppercase tracking-[0.8em] mb-4">{label}</label>
            <select 
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full bg-black/50 border-b border-white/10 py-4 outline-none focus:border-accent transition-all uppercase text-sm font-bold tracking-widest appearance-none cursor-pointer"
            >
                {options.map((opt: string) => <option key={opt} value={opt} className="bg-black text-white">{opt}</option>)}
            </select>
        </div>
    );
}
