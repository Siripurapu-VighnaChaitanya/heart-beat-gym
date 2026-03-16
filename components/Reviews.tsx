"use client";

import { useEffect, useState } from "react";
import { addDocument, getDocuments } from "@/lib/firestore";
import { Star, MessageCircle, ArrowRight, Crown } from "lucide-react";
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
      alert("Testimony transmitted. Awaiting verification.");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-32">
          
          <div className="lg:w-1/2">
             <span className="text-[10px] font-bold text-accent uppercase tracking-[1em] mb-10 block">Voices</span>
             <h2 className="text-7xl md:text-[8vw] font-bebas leading-[0.85] text-white mb-16 uppercase">THE <br /> <span className="text-accent underline decoration-white/10">DIARIES.</span></h2>
             
             <div className="space-y-16 max-h-[700px] overflow-y-auto pr-8 custom-scrollbar">
               {reviews.length > 0 ? reviews.map((review, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: -30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   className="relative group pb-12 border-b border-white/5 last:border-0"
                 >
                   <div className="flex gap-1 text-accent mb-6">
                      {[...Array(review.rating)].map((_, idx) => <Star key={idx} size={14} fill="currentColor" />)}
                   </div>
                   <p className="text-2xl font-bebas tracking-widest text-white italic mb-8 leading-relaxed">{`"${review.text}"`}</p>
                   <div className="flex items-center gap-6">
                      <div className="w-12 h-px bg-accent" />
                      <p className="font-outfit text-xs font-bold tracking-[0.4em] text-gray-500 uppercase">{review.name}</p>
                      <Crown size={12} className="text-accent/30" />
                   </div>
                 </motion.div>
               )) : (
                 <p className="font-outfit text-gray-700 uppercase tracking-widest">Awaiting first transcript...</p>
               )}
             </div>
          </div>

          <div className="lg:w-1/2">
             <div className="bg-secondary p-12 md:p-20 rounded-[5rem] relative border border-white/5 shadow-2xl">
                <h4 className="text-5xl font-bebas mb-16 uppercase text-white tracking-widest">Post Testimony</h4>
                <form onSubmit={handleSubmit} className="space-y-12">
                   <div>
                      <label className="block text-[10px] font-bold text-accent uppercase tracking-[0.8em] mb-6">Identity</label>
                      <input 
                        type="text" 
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                        className="w-full bg-black/50 border-b border-white/5 py-4 outline-none focus:border-accent transition-all uppercase text-sm font-bold tracking-widest placeholder:text-gray-900"
                        placeholder="Your Name"
                      />
                   </div>
                   <div>
                      <label className="block text-[10px] font-bold text-accent uppercase tracking-[0.8em] mb-6">Assessment (1-5)</label>
                      <select 
                        value={newReview.rating}
                        onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                        className="w-full bg-black/50 border-b border-white/5 py-4 outline-none focus:border-accent transition-all uppercase text-sm font-bold tracking-widest appearance-none cursor-pointer"
                      >
                         {[5,4,3,2,1].map(n => <option key={n} value={n} className="bg-black text-white">{n} STARS</option>)}
                      </select>
                   </div>
                   <div>
                      <label className="block text-[10px] font-bold text-accent uppercase tracking-[0.8em] mb-6">The Journey</label>
                      <textarea 
                        rows={4}
                        required
                        value={newReview.text}
                        onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                        className="w-full bg-black/50 border-b border-white/5 py-4 outline-none focus:border-accent transition-all uppercase text-sm font-bold tracking-widest resize-none placeholder:text-gray-900"
                        placeholder="Narrative..."
                      />
                   </div>
                   <button 
                     type="submit" 
                     disabled={loading}
                     className="w-full py-8 rounded-full bg-accent text-black font-bebas text-4xl hover:bg-white transition-all duration-500 shadow-2xl flex items-center justify-center gap-6"
                   >
                     {loading ? "TRANSMITTING..." : <>POST TRANSCRIPT <ArrowRight size={32} /></>}
                   </button>
                </form>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
