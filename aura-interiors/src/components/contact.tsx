"use client";

export default function Contact() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-surface">
      <div className="bg-surface-container flex flex-col md:flex-row overflow-hidden border border-outline-variant/10">
        <div className="md:w-1/2 p-16 md:p-24 bg-on-surface text-white flex flex-col justify-between">
          <div>
            <h2 className="font-headline text-5xl mb-8">Begin Your Legacy</h2>
            <p className="font-body text-surface-variant text-lg leading-relaxed max-w-sm">
              We invite you to a private consultation at our Manor Studio or
              your residence.
            </p>
          </div>
          <div className="mt-12 space-y-4">
            <p className="font-label text-primaryContainer uppercase tracking-widest text-xs">
              Direct Office
            </p>
            <p className="font-headline text-xl">+44 (0) 20 7946 0123</p>
            <p className="font-headline text-xl">
              concierge@aura-interiors.com
            </p>
          </div>
        </div>
        <div className="md:w-1/2 p-16 md:p-24 bg-surface">
          <form
            className="space-y-10"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative group">
              <label className="font-label text-on-surface-variant uppercase tracking-[0.2em] text-[10px] block mb-2 font-bold group-focus-within:text-primary transition-colors">
                Your Name
              </label>
              <input
                className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primaryContainer transition-all placeholder:text-on-surface-variant/30"
                placeholder="Arthur Pendragon"
                type="text"
              />
            </div>
            <div className="relative group">
              <label className="font-label text-on-surface-variant uppercase tracking-[0.2em] text-[10px] block mb-2 font-bold group-focus-within:text-primary transition-colors">
                Email Address
              </label>
              <input
                className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primaryContainer transition-all placeholder:text-on-surface-variant/30"
                placeholder="arthur@camelot.com"
                type="email"
              />
            </div>
            <div className="relative group">
              <label className="font-label text-on-surface-variant uppercase tracking-[0.2em] text-[10px] block mb-2 font-bold group-focus-within:text-primary transition-colors">
                The Project Scope
              </label>
              <select className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primaryContainer transition-all appearance-none rounded-none">
                <option>Residential Manor</option>
                <option>Commercial Portfolio</option>
                <option>Bespoke Furniture</option>
                <option>Other Enquiry</option>
              </select>
            </div>
            <div className="relative group">
              <label className="font-label text-on-surface-variant uppercase tracking-[0.2em] text-[10px] block mb-2 font-bold group-focus-within:text-primary transition-colors">
                Narrative Vision
              </label>
              <textarea
                className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primaryContainer transition-all placeholder:text-on-surface-variant/30"
                placeholder="Tell us about the story you wish your space to tell..."
                rows={4}
              />
            </div>
            <button
              className="w-full gold-gradient text-white font-label font-bold uppercase tracking-[0.2em] text-xs py-6 mt-8"
              type="submit"
            >
              Submit Enquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
