export default function Services() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-surface-container-low">
      <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="max-w-2xl">
          <span className="font-label text-primary uppercase tracking-[0.2em] text-xs font-bold block mb-4">
            Our Expertise
          </span>
          <h2 className="font-headline text-4xl md:text-5xl text-on-surface">
            The Craft of Curation
          </h2>
        </div>
        <p className="font-body text-on-surface-variant max-w-md">
          Every detail is considered, from the weight of the fabric to the
          provenance of the stone. Our services are the foundations of your
          legacy.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 bg-surface-container-highest p-12 flex flex-col justify-between group hover:bg-surface transition-colors duration-500 min-h-[400px]">
          <span
            className="material-symbols-outlined text-primaryContainer text-5xl"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            castle
          </span>
          <div>
            <h3 className="font-headline text-3xl mb-4 text-on-surface">
              Residential
            </h3>
            <p className="font-body text-on-surface-variant leading-relaxed">
              Grand estates and intimate sanctuaries designed with a
              royal-rustic sensibility that balances heritage and comfort.
            </p>
          </div>
        </div>
        <div className="md:col-span-5 bg-surface p-12 flex flex-col justify-between group hover:bg-surface-container-highest transition-colors duration-500 border border-outline-variant/10">
          <span
            className="material-symbols-outlined text-primaryContainer text-5xl"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            business_center
          </span>
          <div>
            <h3 className="font-headline text-2xl mb-4 text-on-surface">
              Commercial
            </h3>
            <p className="font-body text-on-surface-variant leading-relaxed">
              Elevated spaces for commerce that command respect and inspire
              confidence.
            </p>
          </div>
        </div>
        <div className="md:col-span-4 bg-surface-container-highest p-12 flex flex-col justify-between min-h-[350px]">
          <span
            className="material-symbols-outlined text-primaryContainer text-4xl"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            architecture
          </span>
          <div>
            <h4 className="font-headline text-xl mb-4">Space Planning</h4>
            <p className="font-body text-sm text-on-surface-variant">
              The architectural science of flow and function within a grand
              volume.
            </p>
          </div>
        </div>
        <div className="md:col-span-4 bg-on-surface p-12 flex flex-col justify-between text-white">
          <span
            className="material-symbols-outlined text-primaryContainer text-4xl"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            chair
          </span>
          <div>
            <h4 className="font-headline text-xl mb-4">Furniture Sourcing</h4>
            <p className="font-body text-sm text-white/70">
              Acquiring rare, artisanal pieces that act as the characters in
              your home&apos;s narrative.
            </p>
          </div>
        </div>
        <div className="md:col-span-4 bg-surface-container-highest p-12 flex flex-col justify-between">
          <span
            className="material-symbols-outlined text-primaryContainer text-4xl"
            style={{ fontVariationSettings: "'FILL' 0" }}
          >
            home_repair_service
          </span>
          <div>
            <h4 className="font-headline text-xl mb-4">Renovation</h4>
            <p className="font-body text-sm text-on-surface-variant">
              Restoring the glory of historical structures with modern
              technological convenience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
