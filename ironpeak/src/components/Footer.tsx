import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 px-6 py-16">
      <div className="mx-auto w-full max-w-screen-2xl grid grid-cols-1 gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-4 font-headline text-4xl font-black uppercase italic tracking-tighter text-zinc-50">
            IronPeak Fitness
          </div>
          <p className="mb-6 font-label text-xs uppercase tracking-tight leading-relaxed text-zinc-500">
            Chennai&apos;s premier destination for strength training and
            performance. No compromises.
          </p>
          <div className="flex gap-4">
            <div className="flex h-10 w-10 cursor-pointer items-center justify-center border border-zinc-800 text-zinc-500 transition-colors hover:text-primary">
              <span className="material-symbols-outlined">
                social_leaderboard
              </span>
            </div>
            <div className="flex h-10 w-10 cursor-pointer items-center justify-center border border-zinc-800 text-zinc-500 transition-colors hover:text-primary">
              <span className="material-symbols-outlined">photo_camera</span>
            </div>
            <div className="flex h-10 w-10 cursor-pointer items-center justify-center border border-zinc-800 text-zinc-500 transition-colors hover:text-primary">
              <span className="material-symbols-outlined">play_circle</span>
            </div>
          </div>
        </div>
        <div>
          <h4 className="mb-6 font-headline text-sm font-bold uppercase tracking-tight text-yellow-500">
            Quick Links
          </h4>
          <ul className="space-y-4 font-headline text-sm font-bold uppercase tracking-tight">
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Our Trainers
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Weekly Schedule
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-headline text-sm font-bold uppercase tracking-tight text-yellow-500">
            Our Programs
          </h4>
          <ul className="space-y-4 font-headline text-sm font-bold uppercase tracking-tight">
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Strength Training
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                HIIT Sessions
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Mobility & Recovery
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Nutrition Plans
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-6 font-headline text-sm font-bold uppercase tracking-tight text-yellow-500">
            Support
          </h4>
          <ul className="space-y-4 font-headline text-sm font-bold uppercase tracking-tight">
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="text-zinc-500 transition-colors hover:text-zinc-100"
              >
                Sitemap
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-screen-2xl flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
        <p className="font-headline text-xs uppercase tracking-tight text-zinc-500">
          © 2024 IronPeak Fitness. Train Hard. Live Strong.
        </p>
        <div className="flex items-center gap-2 font-black text-[10px] uppercase tracking-widest text-zinc-500">
          MADE FOR THE <span className="text-primary">ELITE 1%</span>
        </div>
      </div>
    </footer>
  );
}
