import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-background pt-32 pb-16 overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent/10 blur-[150px] rounded-full -mb-64 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          {/* Main Info */}
          <div className="md:col-span-5">
            <Link href="/" className="text-5xl font-bebas tracking-tighter text-white block mb-8">
              <span className="text-accent glow-text">HEART</span> BEAT GYM
            </Link>
            <p className="text-gray-500 text-lg font-syne leading-relaxed max-w-md uppercase tracking-widest mb-10">
              Defining the absolute ceiling of human performance. Join the elite. Break your limits.
            </p>
            <div className="flex gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-accent hover:border-accent transition-all duration-500 group">
                  <Icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-syne font-bold uppercase tracking-[0.4em] text-white/30 mb-10">Navigation</h4>
            <ul className="space-y-6">
              {['About', 'Services', 'Trainers', 'Pricing', 'Gallery'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-lg font-bebas tracking-widest text-gray-400 hover:text-accent transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-5">
            <h4 className="text-xs font-syne font-bold uppercase tracking-[0.4em] text-white/30 mb-10">The Facility</h4>
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <MapPin className="text-accent shrink-0 mt-1" size={24} />
                <p className="text-xl font-bebas tracking-wide text-gray-300">
                  3Floor 3 Road, Amrutha Varshini, 325, Yelahanka, Bengaluru
                </p>
              </div>
              <div className="flex gap-6 items-start">
                <Phone className="text-accent shrink-0 mt-1" size={24} />
                <p className="text-xl font-bebas tracking-wide text-gray-300">09060944455</p>
              </div>
              <div className="flex gap-6 items-start">
                <Mail className="text-accent shrink-0 mt-1" size={24} />
                <p className="text-xl font-bebas tracking-wide text-gray-300">hq@heartbeatgym.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-syne uppercase tracking-[0.5em] text-gray-600">
            © {new Date().getFullYear()} HEART BEAT GYM. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-[10px] font-syne uppercase tracking-[0.5em] text-gray-600 hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-[10px] font-syne uppercase tracking-[0.5em] text-gray-600 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
