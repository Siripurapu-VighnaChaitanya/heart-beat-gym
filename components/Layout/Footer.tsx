"use client";

import Link from "next/link";
import { Crown, Instagram, Facebook, Twitter, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary pt-32 pb-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32">
          
          {/* Brand */}
          <div className="space-y-10">
            <Link href="/" className="flex items-center gap-3">
              <Crown className="text-accent" size={40} />
              <span className="text-3xl font-bebas tracking-[0.2em] text-white">HEART BEAT</span>
            </Link>
            <p className="text-gray-500 font-outfit text-sm leading-relaxed uppercase tracking-widest">
              The world's most exclusive athletic sanctuary. For those who demand supremacy.
            </p>
            <div className="flex gap-6">
              <SocialIcon icon={<Instagram size={20} />} href="#" />
              <SocialIcon icon={<Facebook size={20} />} href="#" />
              <SocialIcon icon={<Twitter size={20} />} href="#" />
            </div>
          </div>

          {/* Excellence */}
          <div>
            <h4 className="text-accent font-bebas text-xl tracking-[0.3em] mb-10">EXCELLENCE</h4>
            <ul className="space-y-6">
              <FooterLink name="Elite Trainers" href="/trainers" />
              <FooterLink name="Prestige Programs" href="/services" />
              <FooterLink name="The Vault" href="/pricing" />
              <FooterLink name="Collection" href="/gallery" />
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-accent font-bebas text-xl tracking-[0.3em] mb-10">CONCIERGE</h4>
            <ul className="space-y-6">
              <FooterLink name="Membership" href="/register" />
              <FooterLink name="Facility Tour" href="/contact" />
              <FooterLink name="Privacy Policy" href="#" />
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-accent font-bebas text-xl tracking-[0.3em] mb-10">LOCATION</h4>
            <ul className="space-y-8 text-sm font-outfit text-gray-500 uppercase tracking-widest">
              <li className="flex gap-4">
                <MapPin className="text-accent shrink-0" size={18} />
                <span>3rd Floor, Amrutha Varshini, Yelahanka, Bengaluru-560064</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-accent shrink-0" size={18} />
                <span>+91 90609 44455</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-accent shrink-0" size={18} />
                <span>prestige@heartbeatgym.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-outfit text-gray-600 uppercase tracking-[0.5em]">
            © 2024 HEART BEAT GYM | ARCHITECTS OF HUMAN SUPREMACY
          </p>
          <div className="flex gap-10">
            <span className="text-[10px] text-gray-700 uppercase tracking-widest cursor-pointer hover:text-accent transition-colors">Terminus</span>
            <span className="text-[10px] text-gray-700 uppercase tracking-widest cursor-pointer hover:text-accent transition-colors">Integrity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ name, href }: { name: string; href: string }) {
  return (
    <li>
      <Link href={href} className="text-sm font-outfit text-gray-500 hover:text-accent transition-colors uppercase tracking-[0.2em]">
        {name}
      </Link>
    </li>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a href={href} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-500 hover:border-accent hover:text-accent transition-all">
      {icon}
    </a>
  );
}
