"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-md transition-colors duration-500 hover:bg-on-background/90 flex justify-between items-center px-6 md:px-12 py-6 max-w-full mx-auto">
      <div className="font-serif italic text-2xl text-surface">Kallakuri Kitchen</div>

      <div className="hidden md:flex items-center gap-8">
        <a className="font-serif font-bold text-lg text-surface/80 hover:text-primary-container transition-all duration-300" href="#menu">Menu</a>
        <a className="font-serif font-bold text-lg text-surface/80 hover:text-primary-container transition-all duration-300" href="#about">About</a>
        <a className="font-serif font-bold text-lg text-surface/80 hover:text-primary-container transition-all duration-300" href="#reservations">Reservations</a>
        <a className="font-serif font-bold text-lg text-surface/80 hover:text-primary-container transition-all duration-300" href="#contact">Contact</a>
      </div>

      <button className="bg-primary-container text-on-primary-container px-6 py-2 font-bold transition-transform active:scale-95 duration-200">
        Reserve a Table
      </button>

      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-on-background/95 backdrop-blur-md flex flex-col items-center gap-6 py-8 md:hidden">
          <a className="font-serif font-bold text-lg text-surface/80" href="#menu" onClick={() => setMobileOpen(false)}>Menu</a>
          <a className="font-serif font-bold text-lg text-surface/80" href="#about" onClick={() => setMobileOpen(false)}>About</a>
          <a className="font-serif font-bold text-lg text-surface/80" href="#reservations" onClick={() => setMobileOpen(false)}>Reservations</a>
          <a className="font-serif font-bold text-lg text-surface/80" href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
}
