export default function JoinForm() {
  return (
    <section className="relative bg-primary overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-10">
        <h2 className="font-black text-[20vw] uppercase leading-none text-on-primary-container">
          PEAK
        </h2>
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl bg-zinc-950 p-12 shadow-2xl md:p-20">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-5xl font-black uppercase leading-none tracking-tighter text-zinc-50 md:text-7xl">
              Ready to Start?
            </h2>
            <p className="mt-4 font-label uppercase tracking-[0.3em] text-zinc-500">
              Join the Elite 1%
            </p>
          </div>
          <form className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Full Name
              </label>
              <input
                className="w-full border-0 border-b-2 border-white/10 bg-surface-container px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0"
                placeholder="John Doe"
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Phone
              </label>
              <input
                className="w-full border-0 border-b-2 border-white/10 bg-surface-container px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0"
                placeholder="+91 98765 43210"
                type="tel"
              />
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Email Address
              </label>
              <input
                className="w-full border-0 border-b-2 border-white/10 bg-surface-container px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0"
                placeholder="john@example.com"
                type="email"
              />
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Age
              </label>
              <input
                className="w-full border-0 border-b-2 border-white/10 bg-surface-container px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0"
                placeholder="25"
                type="number"
              />
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Fitness Goal
              </label>
              <select className="w-full border-0 border-b-2 border-white/10 bg-zinc-900 px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0">
                <option>Strength Training</option>
                <option>Weight Loss</option>
                <option>Muscle Gain</option>
                <option>General Fitness</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Experience Level
              </label>
              <select className="w-full border-0 border-b-2 border-white/10 bg-zinc-900 px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced / Pro</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Membership Plan
              </label>
              <select className="w-full border-0 border-b-2 border-white/10 bg-zinc-900 px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0">
                <option>Basic (₹1,499)</option>
                <option>Pro (₹2,499)</option>
                <option>Elite (₹4,499)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-headline text-xs font-bold uppercase tracking-widest text-zinc-400">
                Batch Time
              </label>
              <select className="w-full border-0 border-b-2 border-white/10 bg-zinc-900 px-0 py-3 text-zinc-100 transition-all focus:border-primary focus:ring-0">
                <option>Morning (5am - 10am)</option>
                <option>Mid-Day (10am - 4pm)</option>
                <option>Evening (4pm - 11pm)</option>
              </select>
            </div>
            <div className="md:col-span-2 pt-8">
              <button
                className="w-full bg-gradient-to-br from-primary-fixed-dim to-primary py-6 font-headline text-xl font-black uppercase tracking-widest text-on-primary transition-all hover:brightness-110 active:scale-[0.98]"
                type="submit"
              >
                Claim Your Free Trial
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
