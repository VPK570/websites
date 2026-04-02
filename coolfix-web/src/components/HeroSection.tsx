export default function HeroSection() {
  return (
    <section id="home" className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-surface via-surface/80 to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed text-on-primary-fixed rounded-full text-xs font-bold mb-6 tracking-wide">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
            </svg>
            12 YEARS OF EXCELLENCE IN CHENNAI
          </div>
          <h1 className="font-heading text-5xl md:text-7xl font-extrabold tracking-tight text-on-surface leading-[1.1] mb-6">
            Fast AC & Appliance Repair — <span className="text-primary">Right at Your Doorstep.</span>
          </h1>
          <p className="text-lg text-on-surface-variant font-medium mb-10 max-w-lg leading-relaxed">
            Same-day service across Chennai. Trained technicians. Honest pricing. We fix it right, the first time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#quote"
              className="bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/20 active:scale-95"
            >
              Get a Free Quote
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
          <div className="grid grid-cols-3 gap-4 border-t border-outline-variant/20 pt-8">
            <div>
              <div className="text-2xl font-black text-primary mb-1">12+</div>
              <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Years Experience</div>
            </div>
            <div>
              <div className="text-2xl font-black text-primary mb-1">5k+</div>
              <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Happy Customers</div>
            </div>
            <div>
              <div className="text-2xl font-black text-primary mb-1">Same</div>
              <div className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Day Service</div>
            </div>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-2 bg-surface-container">
            <div className="w-full h-[600px] bg-gradient-to-br from-primary/20 to-primary-container/20 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-32 h-32 text-primary/40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22z" />
              </svg>
            </div>
            <div className="absolute bottom-6 left-6 right-6 glass-card p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold text-on-surface">Verified Technician</div>
                <div className="text-xs text-on-surface-variant">Arriving in 60 mins</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
