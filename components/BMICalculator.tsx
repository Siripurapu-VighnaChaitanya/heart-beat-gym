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

ChartJS.register(ArcElement, Tooltip, Legend, DoughnutController);

export default function BMICalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("");

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert cm to m
    if (w > 0 && h > 0) {
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
      
      if (result < 18.5) setCategory("Underweight");
      else if (result < 25) setCategory("Normal weight");
      else if (result < 30) setCategory("Overweight");
      else setCategory("Obese");
    }
  };

  const chartData = {
    datasets: [{
      data: bmi ? [bmi, Math.max(0, 40 - bmi)] : [0, 40],
      backgroundColor: ["#ff2e00", "rgba(255, 255, 255, 0.1)"],
      borderWidth: 0,
    }]
  };

  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-accent text-xl font-medium tracking-[0.5em] uppercase mb-4">Body Metrics</h2>
            <h3 className="text-5xl md:text-7xl font-bebas mb-8 leading-tight">BMI <span className="text-white/50">CALCULATOR</span></h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed uppercase tracking-widest">
              Gauging your body mass index is the first step toward a personalized fitness plan.
            </p>

            <form onSubmit={calculateBMI} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Weight (KG)</label>
                <input 
                  type="number" 
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 75"
                  className="w-full bg-secondary border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Height (CM)</label>
                <input 
                  type="number" 
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 175"
                  className="w-full bg-secondary border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none transition-all"
                  required
                />
              </div>
              <button 
                type="submit"
                className="md:col-span-2 bg-accent text-white py-5 rounded-full font-bebas text-2xl uppercase tracking-widest hover:bg-white hover:text-accent transition-all duration-300"
              >
                Calculate Now
              </button>
            </form>
          </div>

          <div className="lg:w-1/2 flex flex-col items-center">
            <div className="relative w-full max-w-sm aspect-square bg-secondary/30 rounded-full p-12">
              <Doughnut data={chartData} options={{ cutout: '85%', plugins: { legend: { display: false }, tooltip: { enabled: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-6xl font-bebas text-white leading-none">{bmi || "0.0"}</span>
                <span className="text-sm uppercase tracking-[0.3em] text-accent font-bold mt-2">BMI Value</span>
              </div>
            </div>
            
            {category && (
              <div className="mt-8 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <span className="text-xs uppercase tracking-widest text-gray-500 block mb-2">Your Category</span>
                <span className="text-4xl font-bebas text-white tracking-widest uppercase">{category}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
