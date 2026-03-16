"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/auth";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { getDocuments, deleteDocument } from "@/lib/firestore";
import { LogOut, Users, Image as ImageIcon, Star, CreditCard, ChevronRight } from "lucide-react";

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("registrations");
  const [data, setData] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        fetchData("memberships");
      } else {
        router.push("/admin/login");
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const fetchData = async (collection: string) => {
    const docs = await getDocuments(collection);
    setData(docs);
  };

  const handleDelete = async (collection: string, id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await deleteDocument(collection, id);
      fetchData(collection);
    }
  };

  const handleTabChange = (tab: string, collection: string) => {
    setActiveTab(tab);
    fetchData(collection);
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white font-bebas text-4xl animate-pulse">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-black flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-secondary border-r border-white/5 p-8 flex flex-col">
        <h1 className="text-3xl font-bebas mb-12 tracking-tighter">
          HB <span className="text-accent">ADMIN</span>
        </h1>
        
        <nav className="space-y-4 flex-grow">
          {[
            { id: "registrations", label: "Memberships", icon: <Users size={20} />, col: "memberships" },
            { id: "gallery", label: "Gallery", icon: <ImageIcon size={20} />, col: "gallery" },
            { id: "pricing", label: "Pricing", icon: <CreditCard size={20} />, col: "pricing" },
            { id: "reviews", label: "Reviews", icon: <Star size={20} />, col: "reviews" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id, item.col)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl font-bebas text-xl uppercase tracking-widest transition-all ${
                activeTab === item.id ? "bg-accent text-white" : "text-gray-400 hover:bg-white/5"
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <button 
          onClick={() => auth.signOut()}
          className="mt-auto flex items-center gap-4 text-gray-400 hover:text-white transition-colors uppercase font-bebas text-xl tracking-widest"
        >
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-12 overflow-y-auto">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-5xl font-bebas uppercase tracking-widest">{activeTab} Management</h2>
          <button className="bg-white text-black px-8 py-3 rounded-full font-bebas text-lg uppercase tracking-widest hover:bg-accent hover:text-white transition-all">
            + Add New
          </button>
        </div>

        <div className="bg-secondary/50 rounded-3xl border border-white/5 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-black/40">
                <th className="px-8 py-6 uppercase font-bebas text-gray-500 tracking-widest">Detail</th>
                <th className="px-8 py-6 uppercase font-bebas text-gray-500 tracking-widest">Status/Info</th>
                <th className="px-8 py-6 uppercase font-bebas text-gray-500 tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-8 py-6">
                    <p className="font-bebas text-2xl mb-1">{item.fullName || item.name || item.title || "Untitled"}</p>
                    <p className="text-sm text-gray-500">{item.email || item.specialization || item.price}</p>
                  </td>
                  <td className="px-8 py-6 uppercase text-xs tracking-[0.2em] font-medium text-gray-400">
                    {item.plan || item.category || "Active"}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-gray-400 hover:text-white mr-6 uppercase font-bebas">Edit</button>
                    <button 
                      onClick={() => handleDelete(activeTab === "registrations" ? "memberships" : activeTab, item.id)}
                      className="text-accent hover:underline uppercase font-bebas"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-8 py-24 text-center text-gray-500 font-bebas text-2xl">
                    No records found in this category
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
