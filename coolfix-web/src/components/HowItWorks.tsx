const steps = [
  {
    num: 1,
    title: "Call or WhatsApp Us",
    desc: "Share your problem and address. We'll assign a technician immediately.",
    icon: "M2.01 21L23 12 2.01 3 2 10l15 2-15 2z",
  },
  {
    num: 2,
    title: "Technician Visits You",
    desc: "A verified expert arrives at your doorstep for diagnosis and repair.",
    icon: "M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z",
  },
  {
    num: 3,
    title: "Problem Fixed, You Pay",
    desc: "Quality check done. Pay securely once the appliance is working perfectly.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-heading text-4xl font-extrabold text-center mb-20">How It Works</h2>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-surface-container-highest -z-10"></div>
          {steps.map((s) => (
            <div key={s.num} className="text-center group">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary/20 relative">
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-white text-primary font-black rounded-full border-4 border-surface flex items-center justify-center text-sm">
                  {s.num}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-on-primary" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.icon} />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-on-surface-variant text-sm max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
