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
      backgroundColor: ["#ff1f1f", "rgba(255, 255, 255, 0.05)"],
      borderWidth: 0,
    }]
  };

  return (
    <section className="py-40 bg-background overflow-hidden relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2">
            <span className="text-xs font-syne font-bold text-accent uppercase tracking-[0.8em] mb-6 block">Biometrics</span>
            <h3 className="text-6xl md:text-8xl font-bebas mb-12 uppercase leading-none">THE <span className="text-white/20">BODY</span> MATRIX</h3>
            <p className="text-lg font-syne text-gray-500 mb-16 uppercase tracking-widest leading-relaxed">
              Diagnostic data for targeted performance blueprints.
            </p>

            <form onSubmit={calculateBMI} className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="relative">
                <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 font-syne">Mass (KG)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="00"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white font-bebas text-2xl focus:border-accent outline-none transition-all placeholder:text-white/5"
                  required
                />
              </div>
              <div className="relative">
                <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-widest mb-4 font-syne">Stature (CM)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="000"
                  className="w-full bg-transparent border-b border-white/10 py-4 text-white font-bebas text-2xl focus:border-accent outline-none transition-all placeholder:text-white/5"
                  required
                />
              </div>
              <button 
                type="submit"
                className="md:col-span-2 bg-white text-black py-6 rounded-full font-bebas text-3xl uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-500 glow shadow-2xl mt-8"
              >
                Initalize Diagnostic
              </button>
            </form>
          </div>

          <div className="lg:w-1/2 flex flex-col items-center relative">
            <div className="relative w-full max-w-sm aspect-square glass rounded-full p-16 rotate-12 group hover:rotate-0 transition-transform duration-1000">
              <Doughnut data={chartData} options={{ cutout: '88%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center -rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                <span className="text-8xl font-bebas text-white leading-none glow-text">{bmi || "0.0"}</span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold mt-4 font-syne">BMI Factor</span>
              </div>
            </div>
            
            {category && (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-16 text-center"
              >
                <span className="text-[10px] uppercase tracking-[0.8em] text-gray-600 block mb-4 font-syne font-bold">Status Profile</span>
                <span className="text-5xl font-bebas text-white tracking-[0.2em] uppercase glow-text">{category}</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
