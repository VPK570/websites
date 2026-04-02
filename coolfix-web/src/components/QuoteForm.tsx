export default function QuoteForm() {
  return (
    <section id="quote" className="py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <div className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-4">
            <span className="w-10 h-0.5 bg-primary"></span>
            INSTANT BOOKING
          </div>
          <h2 className="font-heading text-4xl font-extrabold mb-6">Get a Free Quote in 2 Minutes</h2>
          <p className="text-on-surface-variant mb-10">
            Fill out the form and our team will call you back with an estimate within 15 minutes.
          </p>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                  Your Name
                </label>
                <input
                  className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                  placeholder="Enter name"
                  type="text"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                  Phone Number
                </label>
                <input
                  className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                  placeholder="+91 XXXXX XXXXX"
                  type="tel"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                  Service Type
                </label>
                <select className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/40 transition-all outline-none">
                  <option>AC Repair</option>
                  <option>AC Installation</option>
                  <option>Refrigerator Repair</option>
                  <option>Washing Machine</option>
                  <option>Other Appliances</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                  Area in Chennai
                </label>
                <input
                  className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/40 transition-all outline-none"
                  placeholder="e.g. Adyar"
                  type="text"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                Problem Description
              </label>
              <textarea
                className="w-full bg-surface-container border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/40 transition-all outline-none h-32 resize-none"
                placeholder="Tell us what's wrong..."
              />
            </div>
            <button
              className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/20 hover:bg-primary-container active:scale-[0.98] transition-all"
              type="submit"
            >
              Submit Request
            </button>
          </form>
        </div>
        <div id="contact" className="space-y-8">
          <div className="bg-surface-container-low p-10 rounded-3xl">
            <h3 className="font-heading text-2xl font-bold mb-8">Service Areas</h3>
            <div className="flex flex-wrap gap-2">
              {["Adyar", "Anna Nagar", "Velachery", "T. Nagar", "Mylapore", "Tambaram", "OMR", "Chromepet", "Nungambakkam"].map(
                (area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-surface-container-lowest rounded-full text-sm font-medium border border-outline-variant/10"
                  >
                    {area}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center gap-6 p-6 bg-surface rounded-2xl border border-outline-variant/20">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <div>
                <div className="font-bold">Head Office</div>
                <div className="text-sm text-on-surface-variant">12, Gandhi Road, Adyar, Chennai - 600020</div>
              </div>
            </div>
            <div className="flex items-center gap-6 p-6 bg-surface rounded-2xl border border-outline-variant/20">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </div>
              <div>
                <div className="font-bold">Phone Support</div>
                <div className="text-sm text-on-surface-variant">+91 98765 43210</div>
              </div>
            </div>
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-8 p-10 bg-[#25D366] text-white rounded-3xl group overflow-hidden relative active:scale-95 transition-all"
          >
            <div className="relative z-10">
              <div className="text-2xl font-black mb-2">Instant Help on WhatsApp</div>
              <p className="opacity-90">Message us now to share photos of your appliance for a quicker estimate.</p>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-32 h-32 absolute -right-4 -bottom-4 opacity-20 group-hover:scale-110 transition-transform"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
