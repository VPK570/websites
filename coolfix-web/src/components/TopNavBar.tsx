"use client";

import Link from "next/link";
import { useState } from "react";

export default function TopNavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <Link href="#home" className="text-xl font-black tracking-tighter text-blue-800 uppercase font-heading">
          CoolFix Services
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="#home" className="text-blue-700 border-b-2 border-blue-700 pb-1 text-sm font-medium">
            Home
          </Link>
          <Link href="#services" className="text-slate-600 hover:text-blue-600 transition-all duration-300 text-sm font-medium">
            Services
          </Link>
          <Link href="#quote" className="text-slate-600 hover:text-blue-600 transition-all duration-300 text-sm font-medium">
            Pricing
          </Link>
          <Link href="#contact" className="text-slate-600 hover:text-blue-600 transition-all duration-300 text-sm font-medium">
            Technicians
          </Link>
          <a
            href="tel:+919876543210"
            className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-primary-container transition-all active:scale-95 flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            Call Now
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-outline-variant/20 px-6 py-4 space-y-3">
          <Link href="#home" onClick={() => setMenuOpen(false)} className="block text-blue-700 font-medium text-sm">Home</Link>
          <Link href="#services" onClick={() => setMenuOpen(false)} className="block text-slate-600 hover:text-blue-600 font-medium text-sm">Services</Link>
          <Link href="#quote" onClick={() => setMenuOpen(false)} className="block text-slate-600 hover:text-blue-600 font-medium text-sm">Pricing</Link>
          <Link href="#contact" onClick={() => setMenuOpen(false)} className="block text-slate-600 hover:text-blue-600 font-medium text-sm">Technicians</Link>
          <a href="tel:+919876543210" className="block bg-primary text-on-primary px-6 py-2.5 rounded-xl font-bold text-sm text-center">
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
}
