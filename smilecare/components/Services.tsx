const services = [
  {
    icon: "cleaning_services",
    title: "Teeth Cleaning",
    description:
      "Professional scaling and polishing to remove plaque and maintain optimal gum health.",
  },
  {
    icon: "flare",
    title: "Teeth Whitening",
    description:
      "Advanced laser whitening treatments to brighten your smile safely and effectively.",
  },
  {
    icon: "medical_services",
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacements using high-grade titanium implants.",
  },
  {
    icon: "grid_view",
    title: "Braces & Aligners",
    description:
      "Correcting misaligned teeth with traditional braces or modern invisible aligners.",
  },
  {
    icon: "dentistry",
    title: "Root Canal Treatment",
    description:
      "Pain-free endodontic therapy to save decayed or infected teeth from extraction.",
  },
  {
    icon: "health_and_safety",
    title: "Cosmetic Dentistry",
    description:
      "Veneers, bonding, and smile makeovers tailored to your facial aesthetics.",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-surface-container-low" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-primary font-label text-sm font-semibold tracking-[0.1rem] uppercase mb-2 block">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
            Comprehensive Dental Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-surface-container-lowest p-8 rounded-xl ghost-border hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">
                  {service.icon}
                </span>
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">
                {service.title}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
