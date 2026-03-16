"use client";

import { useEffect, useState } from "react";
import { addDocument, getDocuments } from "@/lib/firestore";
import { Star } from "lucide-react";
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
      alert("Review submitted! It will appear once approved by admin.");
    } catch (error) {
      console.error("Error submitting review:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-accent text-xl font-medium tracking-[0.5em] uppercase mb-4">Testimonials</h2>
          <h3 className="text-5xl md:text-7xl font-bebas">Voices of <span className="text-white/50">Steel</span></h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Review List Slider-like grid */}
          <div className="space-y-6">
            {reviews.length > 0 ? reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-black p-8 rounded-2xl border border-white/5"
              >
                <div className="flex gap-1 text-accent mb-4">
                  {[...Array(review.rating)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <p className="font-bebas text-xl tracking-widest">— {review.name}</p>
              </motion.div>
            )) : (
               <div className="bg-black p-8 rounded-2xl border border-white/5 opacity-50">
                <p className="text-gray-500 italic">No reviews yet. Be the first to share your journey!</p>
              </div>
            )}
          </div>

          {/* Review Form */}
          <div className="bg-black p-10 rounded-[2.5rem] border border-white/5 self-start">
            <h4 className="text-3xl font-bebas mb-8 tracking-tighter">Submit a Review</h4>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Display Name</label>
                <input 
                  type="text" 
                  value={newReview.name}
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  className="w-full bg-secondary border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Rating (1-5)</label>
                <select 
                  value={newReview.rating}
                  onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                  className="w-full bg-secondary border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none appearance-none"
                >
                  {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Your Story</label>
                <textarea 
                  rows={4}
                  value={newReview.text}
                  onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                  className="w-full bg-secondary border border-white/10 rounded-xl px-6 py-4 text-white focus:border-accent outline-none resize-none"
                  required
                />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-accent text-white py-4 rounded-full font-bebas text-2xl uppercase tracking-widest hover:bg-white hover:text-accent transition-all duration-300"
              >
                {loading ? "Sending..." : "Post Review"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
