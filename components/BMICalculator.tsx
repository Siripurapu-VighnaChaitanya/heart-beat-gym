"use client";

import { useState } from "react";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  DoughnutController
} from 'chart.js';
import { motion } from "framer-motion";
import { Crown } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend, DoughnutController);

export default function BMICalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w > 0 && h > 0) {
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
      if (result < 18.5) setCategory("Underweight");
      else if (result < 25) setCategory("Optimized");
      else if (result < 30) setCategory("Overreach");
      else setCategory("Critical");
    }
  };

  const chartData = {
    datasets: [{
      data: bmi ? [bmi, Math.max(0, 40 - bmi)] : [0, 40],
      backgroundColor: ["#d4af37", "rgba(255, 255, 255, 0.05)"],
      borderWidth: 0,
    }]
  };

  return (
    <section className="py-40 bg-black overflow-hidden relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2">
            <span className="text-[10px] font-bold text-accent uppercase tracking-[1em] mb-8 block">Biometrics</span>
            <h3 className="text-7xl md:text-9xl font-bebas mb-12 uppercase leading-none">THE <span className="text-accent underline decoration-white/10">MATRIX</span></h3>
            <p className="text-lg font-outfit text-gray-500 mb-16 uppercase tracking-widest leading-relaxed">
              Diagnostic data for targeted performance blueprints.
            </p>

            <form onSubmit={calculateBMI} className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4">Mass (KG)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="00"
                  className="w-full bg-transparent border-b border-accent/20 py-4 text-white font-bebas text-4xl focus:border-accent outline-none transition-all placeholder:text-gray-900"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4">Stature (CM)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="000"
                  className="w-full bg-transparent border-b border-accent/20 py-4 text-white font-bebas text-4xl focus:border-accent outline-none transition-all placeholder:text-gray-900"
                  required
                />
              </div>
              <button 
                type="submit"
                className="md:col-span-2 bg-accent text-black py-8 rounded-full font-bebas text-4xl uppercase tracking-widest hover:bg-white transition-all duration-500 shadow-2xl mt-8"
              >
                INITIALIZE DIAGNOSTIC
              </button>
            </form>
          </div>

          <div className="lg:w-1/2 flex flex-col items-center relative">
            <div className="relative w-full max-w-sm aspect-square bg-secondary rounded-full p-16 border border-accent/20 shadow-[0_0_100px_rgba(212,175,55,0.1)]">
              <Doughnut data={chartData} options={{ cutout: '90%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Crown className="text-accent mb-4 opacity-50" size={32} />
                <span className="text-8xl font-bebas text-white leading-none">{bmi || "0.0"}</span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold mt-4">Factor</span>
              </div>
            </div>
            
            {category && (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-16 text-center"
              >
                <span className="text-[10px] uppercase tracking-[1em] text-gray-600 block mb-4 font-bold">Status Profile</span>
                <span className="text-6xl font-bebas text-white tracking-[0.2em] uppercase">{category}</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
