"use client";

import { useState } from "react";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { registerUser } from "@/lib/auth";
import { addDocument } from "@/lib/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, User, Shield, Target } from "lucide-react";

export default function Register() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", phone: "", age: "", gender: "Male",
    plan: "Performance", goal: "Hypertrophy"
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
      <div className="flex flex-col min-h-screen bg-background text-white font-syne">
        <Navbar />
        
        <main className="pt-40 pb-24 flex items-center justify-center">
           <div className="container mx-auto px-6 max-w-4xl">
              <div className="glass p-12 md:p-24 rounded-[4rem] relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full bg-accent/5 blur-[120px] -z-10" />
                 
                 <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div 
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-12"
                      >
                         <div>
                            <span className="text-xs font-bold text-accent uppercase tracking-[0.8em] mb-4 block">Stage 01</span>
                             <h2 className="text-6xl md:text-8xl font-bebas mb-12 leading-none uppercase">Identity <br /> <span className="text-white/20">{"Genesis"}</span></h2>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <InputField label="Citizen Name" placeholder="e.g. Vikram" value={formData.name} onChange={(v) => setFormData({...formData, name: v})} />
                            <InputField label="Electronic Mail" placeholder="hq@mail.com" value={formData.email} onChange={(v) => setFormData({...formData, email: v})} />
                            <InputField label="Secure Key" placeholder="••••••••" type="password" value={formData.password} onChange={(v) => setFormData({...formData, password: v})} />
                            <InputField label="Comm-Line" placeholder="+91 0000 0000" value={formData.phone} onChange={(v) => setFormData({...formData, phone: v})} />
                         </div>

                         <button onClick={() => setStep(2)} className="w-full py-6 rounded-full bg-white text-black font-bebas text-3xl uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-500 glow flex items-center justify-center gap-6">
                            Next Stage <ChevronRight size={32} />
                         </button>
                      </motion.div>
                    )}

                    {step === 2 && (
                       <motion.div 
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-12"
                      >
                         <div>
                            <span className="text-xs font-bold text-accent uppercase tracking-[0.8em] mb-4 block">Stage 02</span>
                             <h2 className="text-6xl md:text-8xl font-bebas mb-12 leading-none uppercase">Objective <br /> <span className="text-white/20">{"Matrix"}</span></h2>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <SelectField label="Performance Tier" options={["Essentials", "Performance", "Absolute"]} value={formData.plan} onChange={(v) => setFormData({...formData, plan: v})} />
                            <SelectField label="Active Objective" options={["Hypertrophy", "Fat Loss", "Athleticism", "Health"]} value={formData.goal} onChange={(v) => setFormData({...formData, goal: v})} />
                            <InputField label="Physical Age" placeholder="24" value={formData.age} onChange={(v) => setFormData({...formData, age: v})} />
                            <SelectField label="Physiology" options={["Male", "Female", "Other"]} value={formData.gender} onChange={(v) => setFormData({...formData, gender: v})} />
                         </div>

                         <div className="flex flex-col md:flex-row gap-6">
                            <button onClick={() => setStep(1)} className="md:w-1/3 py-6 rounded-full border border-white/10 font-bebas text-2xl uppercase tracking-widest hover:bg-white/5 transition-all">
                                Back
                            </button>
                            <button onClick={handleRegister} disabled={loading} className="md:w-2/3 py-6 rounded-full bg-white text-black font-bebas text-3xl uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-500 glow">
                                {loading ? "Initializing..." : "Finalize Contract"}
                            </button>
                         </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div 
                        key="step3"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-center py-12"
                      >
                         <div className="w-32 h-32 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center mx-auto mb-10 text-accent glow">
                            <CheckCircle2 size={64} />
                         </div>
                          <h2 className="text-7xl font-bebas mb-6 leading-none uppercase">Access <br /> <span className="text-accent glow-text">{"Granted"}</span></h2>
                         <p className="text-lg font-syne text-gray-400 uppercase tracking-widest leading-relaxed mb-12">
                            Welcome to the elite. Your biometric profile is being initialized.
                         </p>
                         <button onClick={() => window.location.href = "/"} className="bg-white text-black px-16 py-6 rounded-full font-bebas text-3xl hover:bg-accent hover:text-white transition-all duration-500">
                            Enter Sanctuary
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
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">{label}</label>
            <input 
              type={type} 
              required
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent border-b border-white/10 pb-4 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest placeholder:text-white/5"
            />
        </div>
    );
}

function SelectField({ label, options, value, onChange }: { label: string, options: string[], value: string, onChange: (v: string) => void }) {
    return (
        <div>
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">{label}</label>
            <select 
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full bg-transparent border-b border-white/10 pb-4 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest appearance-none cursor-pointer"
            >
                {options.map((opt: string) => <option key={opt} value={opt} className="bg-black text-white">{opt}</option>)}
            </select>
        </div>
    );
}
