"use client";

import { useEffect, useState } from "react";
import { addDocument, getDocuments } from "@/lib/firestore";
import { Star, MessageCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Reviews() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, text: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchReviews = async () => {
      const data = await getDocuments("reviews") as any[];
      setReviews(data.filter(r => r.approved !== false));
    };
    fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDocument("reviews", { ...newReview, approved: false });
      setNewReview({ name: "", rating: 5, text: "" });
      alert("Testomony transmitted. Awaiting verification.");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-24">
          
          <div className="lg:w-1/2">
             <span className="text-xs font-syne font-bold text-accent uppercase tracking-[1em] mb-8 block">Voices</span>
             <h2 className="text-8xl md:text-[8vw] font-bebas leading-[0.85] mb-12">THE <span className="text-white/20">{"STEEL"}</span> <br /> DIARIES</h2>
             
             <div className="space-y-12 max-h-[600px] overflow-y-auto pr-8 custom-scrollbar">
               {reviews.length > 0 ? reviews.map((review, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: -30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   className="glass p-12 rounded-[3.5rem] relative"
                 >
                   <div className="flex gap-2 text-accent mb-8">
                      {[...Array(review.rating)].map((_, idx) => <Star key={idx} size={14} fill="currentColor" />)}
                   </div>
                   <p className="text-xl font-syne text-gray-400 italic mb-8 leading-relaxed uppercase tracking-wider">{`"${review.text}"`}</p>
                   <div className="flex items-center gap-6">
                      <div className="w-px h-12 bg-accent" />
                      <p className="font-bebas text-3xl tracking-widest text-white">{review.name}</p>
                   </div>
                 </motion.div>
               )) : (
                 <div className="glass p-12 rounded-[3.5rem] opacity-30">
                    <p className="font-syne text-gray-600 uppercase tracking-widest">Awaiting first transcript...</p>
                 </div>
               )}
             </div>
          </div>

          <div className="lg:w-1/2">
             <div className="glass p-12 md:p-20 rounded-[4rem] relative sticky top-32">
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent/5 blur-[100px] -z-10" />
                <h4 className="text-5xl font-bebas mb-12 tracking-tighter">Submit Transcript</h4>
                <form onSubmit={handleSubmit} className="space-y-10">
                   <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 font-syne">Identity</label>
                      <input 
                        type="text" 
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest placeholder:text-white/5"
                        placeholder="Your Name"
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 font-syne">Assessment (1-5)</label>
                      <select 
                        value={newReview.rating}
                        onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                        className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest appearance-none cursor-pointer"
                      >
                         {[5,4,3,2,1].map(n => <option key={n} value={n} className="bg-black text-white">{n} STARS</option>)}
                      </select>
                   </div>
                   <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 font-syne">The Journey</label>
                      <textarea 
                        rows={4}
                        required
                        value={newReview.text}
                        onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                        className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent transition-colors uppercase text-sm font-bold tracking-widest resize-none placeholder:text-white/5"
                        placeholder="Narrative..."
                      />
                   </div>
                   <button 
                     type="submit" 
                     disabled={loading}
                     className="w-full py-6 rounded-full bg-white text-black font-bebas text-3xl hover:bg-accent hover:text-white transition-all duration-500 glow flex items-center justify-center gap-6"
                   >
                     {loading ? "Transmitting..." : <>Post Testimony <ArrowRight size={24} /></>}
                   </button>
                </form>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
