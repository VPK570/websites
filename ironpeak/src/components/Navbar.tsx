import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
      <div className="flex w-full max-w-screen-2xl items-center justify-between mx-auto px-6 py-4">
        <div className="font-headline text-2xl font-black uppercase italic tracking-tighter text-zinc-50">
          IronPeak Fitness
        </div>
        <div className="hidden gap-8 font-headline font-bold uppercase tracking-tighter md:flex">
          <Link
            href="#programs"
            className="text-zinc-400 transition-all duration-150 ease-out hover:text-yellow-400"
          >
            Programs
          </Link>
          <Link
            href="#schedule"
            className="text-zinc-400 transition-all duration-150 ease-out hover:text-yellow-400"
          >
            Schedule
          </Link>
          <Link
            href="#trainers"
            className="text-zinc-400 transition-all duration-150 ease-out hover:text-yellow-400"
          >
            Trainers
          </Link>
          <Link
            href="#contact"
            className="text-zinc-400 transition-all duration-150 ease-out hover:text-yellow-400"
          >
            Locations
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined scale-95 cursor-pointer text-yellow-500 active:scale-90 transition-transform">
            bolt
          </span>
          <button className="bg-primary px-6 py-2 font-headline font-bold uppercase tracking-tighter text-on-primary scale-95 active:scale-90 transition-transform">
            Join Now
          </button>
        </div>
      </div>
    </nav>
  );
}
