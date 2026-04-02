export default function Navbar() {
  return (
    <nav className="w-full top-0 sticky z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-6 md:px-12 py-6 max-w-[1920px] mx-auto">
      <span className="font-headline text-3xl font-bold tracking-tighter text-on-surface">
        Aura Interiors
      </span>
      <div className="hidden md:flex gap-12">
        <a
          className="font-headline text-lg tracking-[-0.02em] font-normal text-primaryContainer border-b-2 border-primaryContainer pb-1"
          href="#manor"
        >
          The Manor
        </a>
        <a
          className="font-headline text-lg tracking-[-0.02em] font-normal text-on-surface opacity-80 hover:text-primaryContainer transition-colors duration-300"
          href="#portfolios"
        >
          Portfolios
        </a>
        <a
          className="font-headline text-lg tracking-[-0.02em] font-normal text-on-surface opacity-80 hover:text-primaryContainer transition-colors duration-300"
          href="#materials"
        >
          Materials
        </a>
        <a
          className="font-headline text-lg tracking-[-0.02em] font-normal text-on-surface opacity-80 hover:text-primaryContainer transition-colors duration-300"
          href="#story"
        >
          Our Story
        </a>
      </div>
      <button className="gold-gradient text-on-primary font-label font-bold uppercase tracking-[0.1em] text-xs px-8 py-4 transition-transform active:scale-95 duration-200">
        Start Your Project
      </button>
    </nav>
  );
}
