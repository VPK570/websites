const testimonials = [
  {
    quote:
      "Meera transformed our family estate into a living masterpiece. The way she blends royal grandeur with rustic warmth is truly unmatched.",
    author: "Lord Jonathan Sterling",
  },
  {
    quote:
      "Aura Interiors doesn&apos;t just design rooms; they curate experiences. Every morning I wake up in a space that feels like a sanctuary.",
    author: "Elena Rossi, Galleria Milano",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-on-surface text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
        <span
          className="material-symbols-outlined text-[400px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          format_quote
        </span>
      </div>
      <div className="px-6 md:px-12 lg:px-24">
        <span className="font-label text-primaryContainer uppercase tracking-[0.2em] text-xs font-bold block mb-12">
          Client Appraisals
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {testimonials.map((t, i) => (
            <div key={i} className="space-y-8">
              <p className="font-headline text-3xl md:text-4xl italic leading-relaxed text-surface-variant">
                {t.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary" />
                <p className="font-label uppercase tracking-widest text-sm text-primaryContainer">
                  {t.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
