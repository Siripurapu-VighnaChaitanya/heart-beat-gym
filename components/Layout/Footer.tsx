import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo and Info */}
          <div>
            <Link href="/" className="text-3xl font-bebas tracking-tighter text-white block mb-6">
              <span className="text-accent">HEART</span> BEAT GYM
            </Link>
            <p className="text-gray-400 mb-8 leading-relaxed">
              PUSH YOUR LIMITS. BREAK THE RULES. BECOME THE BEST VERSION OF YOURSELF.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bebas mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-400 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/trainers" className="text-gray-400 hover:text-accent transition-colors">Trainers</Link></li>
              <li><Link href="/pricing" className="text-gray-400 hover:text-accent transition-colors">Pricing Plans</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bebas mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li className="text-gray-400">Strength Training</li>
              <li className="text-gray-400">Weight Loss Programs</li>
              <li className="text-gray-400">Personal Training</li>
              <li className="text-gray-400">Functional Fitness</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bebas mb-6">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-400">
                <MapPin className="text-accent shrink-0" size={20} />
                <span>3Floor 3 Road, Amrutha Varshini, 325, Road, A Cross Road, Yelahanka, Bengaluru</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Phone className="text-accent shrink-0" size={20} />
                <span>09060944455</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Mail className="text-accent shrink-0" size={20} />
                <span>contact@heartbeatgym.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} HEART BEAT GYM. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
