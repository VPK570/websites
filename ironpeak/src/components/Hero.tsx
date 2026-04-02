export default function Hero() {
  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC941GL1FenZMCHsp8qcOG3LLfpbRUQ1oJuW2i1_DTxKl9gpKDFlXx4VYn8KNw182HYikkPsqeHeB_vPekAfHG7U1cX0bKJBBsop14kLee0DRXYa4XWERvHNMnUzhAqAY_LjqCMzVg6-RjgQktQ6ldaep8naf7Y5VHB8m37f1kJ6wO1ZnJp5ITAYDwGmgpgzpSaHVLsf5GC-FQ-o9JF45KaKZl1HMQXIavMNwG_785SYHb8TK89FmDg-FL4D9_YMbP0yFE7wQ5550h"
          alt="Hero background"
          className="h-full w-full object-cover grayscale opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-zinc-950/50" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <h1 className="font-headline mb-6 text-6xl font-black uppercase leading-none tracking-tighter md:text-9xl">
          No Excuses. <br />
          <span className="text-primary">— Just Results.</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg font-medium text-on-surface-variant md:text-xl">
          Chennai&apos;s most serious fitness studio. Real training. Real
          progress. Designed for those who demand the absolute best from
          themselves.
        </p>
        <div className="mb-16 flex flex-col items-center justify-center gap-6 md:flex-row">
          <button className="w-full bg-gradient-to-br from-primary-fixed-dim to-primary px-10 py-5 font-headline text-xl font-bold uppercase tracking-tighter text-on-primary transition-all hover:brightness-110 md:w-auto">
            Start Your Journey
          </button>
          <button className="w-full border-2 border-primary px-10 py-5 font-headline text-xl font-bold uppercase tracking-tighter text-primary transition-all hover:bg-primary/10 md:w-auto">
            View Membership Plans
          </button>
        </div>
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 border-t border-white/10 pt-12 md:grid-cols-3">
          <div className="flex flex-col">
            <span className="font-headline text-4xl font-black text-primary">
              500+
            </span>
            <span className="font-label text-xs uppercase tracking-widest text-zinc-500">
              Active Members
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-4xl font-black text-primary">
              15+
            </span>
            <span className="font-label text-xs uppercase tracking-widest text-zinc-500">
              Expert Trainers
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-4xl font-black text-primary">
              4
            </span>
            <span className="font-label text-xs uppercase tracking-widest text-zinc-500">
              Locations Across Chennai
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
