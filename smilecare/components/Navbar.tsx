"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        <a
          href="#"
          className="text-2xl font-bold text-teal-800 font-headline tracking-tight"
        >
          SmileCare Dental Clinic
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-600 hover:text-teal-500 transition-colors duration-300 font-headline tracking-tight font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-medium scale-95 active:opacity-80 transition-transform hover:bg-primary-container"
          >
            Book Appointment
          </a>
        </div>

        <button
          className="md:hidden text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-outline-variant/20 px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-slate-600 hover:text-teal-500 transition-colors font-manrope font-medium py-2"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className="block bg-primary text-on-primary px-6 py-3 rounded-xl font-medium text-center"
            onClick={() => setMenuOpen(false)}
          >
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  );
}
