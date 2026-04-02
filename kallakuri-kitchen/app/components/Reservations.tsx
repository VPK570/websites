export default function Reservations() {
  return (
    <section className="py-24 bg-surface-container-highest" id="reservations">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden shadow-2xl bg-surface">
          <div className="relative hidden lg:block">
            <img
              alt="Reservation Table"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4uy3z2sFYEtKHtcJNSxod2IBvb8TVaYATJpMHK7ks5_yz4zD0F-A51-JrPSHULGK78pa-NV2OW81SM2k_HDgE9-4x_aRj_z0NOJr_W5QAF-tAjEokPM_4Dnkm22JcAjbF3zdKtT4o-CId9WO3YBUQBbu5xLf-johqfEOEOuz8QuK2BgKNr3RnjfijlCn_h3Jr9uZ-bhxM1yF3Ixz5eGnXU73yT0yIrlLlgUM8-I48rKwnhLDGhsQ-Z_-I8yuspHilbJQw9tR1PYVk"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
          </div>
          <div className="p-12 md:p-20">
            <h2 className="font-serif text-4xl mb-8">Secure Your Table</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Full Name</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all p-2 px-0" placeholder="Aravind Kumar" type="text" />
                </div>
                <div className="space-y-1">
                  <label className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Email Address</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all p-2 px-0" placeholder="aravind@example.com" type="email" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Guests</label>
                  <select className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all p-2 px-0">
                    <option>2 People</option>
                    <option>4 People</option>
                    <option>6+ People</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Date</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all p-2 px-0" type="date" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Special Requests</label>
                <textarea className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary transition-all p-2 px-0" placeholder="Anniversary celebration..." rows={2} />
              </div>
              <button className="w-full bg-on-background text-surface py-5 font-bold hover:bg-primary transition-colors" type="submit">
                Confirm Reservation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
