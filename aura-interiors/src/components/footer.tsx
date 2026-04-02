export default function Footer() {
  return (
    <footer className="w-full relative mt-24 bg-on-surface flex flex-col md:flex-row justify-between px-12 md:px-20 py-16 md:py-24 gap-12 text-surface-variant">
      <div className="max-w-sm">
        <span className="font-headline italic text-2xl text-primaryContainer mb-4 block">
          Aura Interiors
        </span>
        <p className="font-body uppercase tracking-[0.1em] text-xs font-semibold opacity-70 leading-loose">
          Creating heritage for the modern world. Every project is a curated
          masterpiece of architectural storytelling.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4">
          <span className="font-body uppercase tracking-[0.1em] text-xs font-semibold text-primaryContainer">
            The Collection
          </span>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Manors
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Penthouses
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Bespoke
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-body uppercase tracking-[0.1em] text-xs font-semibold text-primaryContainer">
            Private Consult
          </span>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Book Studio
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            On-Site Visit
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Virtual
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-body uppercase tracking-[0.1em] text-xs font-semibold text-primaryContainer">
            Studio Philosophy
          </span>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Sustainability
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Craftsmanship
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Materials
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-body uppercase tracking-[0.1em] text-xs font-semibold text-primaryContainer">
            Legal
          </span>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Privacy
          </a>
          <a className="font-body uppercase tracking-[0.1em] text-[10px] opacity-70 hover:text-primaryContainer transition-all" href="#">
            Terms
          </a>
        </div>
      </div>
      <div className="mt-12 md:mt-0 md:self-end text-[10px] font-body uppercase tracking-[0.2em] opacity-40">
        &copy; 2026 Aura Interiors. All Rights Reserved.
      </div>
    </footer>
  );
}
