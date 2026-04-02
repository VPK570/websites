const services = [
  {
    icon: "ac_unit",
    title: "AC Repair & Service",
    description: "Complete gas charging, leak detection, and filter cleaning.",
  },
  {
    icon: "home_repair_service",
    title: "AC Installation",
    description: "Expert installation for Split and Window AC units.",
  },
  {
    icon: "kitchen",
    title: "Refrigerator Repair",
    description: "Fixing cooling issues, compressor problems, and gas refills.",
  },
  {
    icon: "local_laundry_service",
    title: "Washing Machine Repair",
    description: "Repair for front load, top load, and semi-automatic machines.",
  },
  {
    icon: "water_drop",
    title: "Water Purifier Service",
    description: "Filter changes and deep cleaning for all RO systems.",
  },
  {
    icon: "microwave",
    title: "Microwave & Oven Repair",
    description: "Fixing heating issues, panels, and internal electrical faults.",
  },
];

const iconPaths: Record<string, string> = {
  ac_unit: "M19.96 10.71H16V8.05l2.91-1.69-1-1.73-2.91 1.69-1.41-1.41L15.27 2H13.2l-1.69 2.91H8.05V2H6v2.91L4.36 2 2.63 3.76l1.69 2.91L2.63 8.34 3.76 9.27 6.05 7.86v3.2H2v2h4.05v3.2L3.76 14.73l-1.13.93 1.69 2.91 2.91-1.69L8.05 18.6V22h2v-3.4l1.69 2.91 1.73-1-1.69-2.91 1.41-1.41 2.91 1.69 1-1.73-2.91-1.69V12.71h3.96l-1.69 2.91 1.73 1 1.69-2.91 1.41 1.41-1.69 2.91 1.73 1 1.69-2.91H22v-2h-3.96l1.69-2.91-1.73-1-1.69 2.91-1.41-1.41 1.69-2.91-1.73-1-1.69 2.91zM14 14.71V9.29h-4v5.42h4z",
  home_repair_service: "M22.7 14.3l-2.4-2.4-1.4 1.4 2.4 2.4c.4.4 1 .4 1.4 0 .4-.4.4-1 0-1.4zM11 19h2v-2h-2v2zM11 11h2V5h-2v6zM11 15h2v-2h-2v2zM17.1 11.3l2.4-2.4-1.4-1.4-2.4 2.4c-.4.4-.4 1 0 1.4.4.4 1 .4 1.4 0zM12.6 2.3c-.4-.4-1-.4-1.4 0L8.8 4.7l1.4 1.4 2.4-2.4c.4-.4.4-1 0-1.4zM6.3 11.3c.4.4 1 .4 1.4 0l2.4-2.4-1.4-1.4-2.4 2.4c-.4.4-.4 1 0 1.4zM4.3 16.3l2.4-2.4-1.4-1.4-2.4 2.4c-.4.4-.4 1 0 1.4.4.4 1 .4 1.4 0zM22 18v2H2v-2c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2z",
  kitchen: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H6V4h12v16zM8 6h8v2H8V6zm0 4h8v2H8v-2zm0 4h5v2H8v-2z",
  local_laundry_service: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z",
  water_drop: "M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2C20 10.48 17.33 6.55 12 2zm0 18c-3.35 0-6-2.57-6-6.2 0-2.34 1.95-5.44 6-9.14 4.05 3.7 6 6.79 6 9.14 0 3.63-2.65 6.2-6 6.2z",
  microwave: "M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H4V5h16v14zM6 14h2v-2H6v2zm0-4h2V8H6v2zm4 4h2v-2h-2v2zm0-4h2V8h-2v2zm4 4h2v-2h-2v2zm0-4h2V8h-2v2zm4 4h2v-2h-2v2zm0-4h2V8h-2v2z",
};

export default function ServicesGrid() {
  return (
    <section id="services" className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-heading text-4xl font-extrabold mb-4">Our Specializations</h2>
          <p className="text-on-surface-variant font-medium">Professional repair services starting from just ₹299.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-surface-container-lowest p-8 rounded-2xl hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d={iconPaths[s.icon]} />
                </svg>
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-on-surface-variant text-sm mb-6">{s.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-primary font-black">Starting ₹299</span>
                <a href="#quote" className="text-sm font-bold flex items-center gap-1 text-on-surface-variant group-hover:text-primary transition-colors">
                  Book Now
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
