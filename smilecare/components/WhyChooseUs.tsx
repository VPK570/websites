const advantages = [
  {
    icon: "person_check",
    title: "Experienced Doctor",
    description: "Expertise you can trust with years of specialized practice.",
  },
  {
    icon: "biotech",
    title: "Modern Equipment",
    description: "Latest dental technology for precise and efficient results.",
  },
  {
    icon: "sentiment_satisfied",
    title: "Painless Procedures",
    description: "Gentle techniques designed for your total comfort.",
  },
  {
    icon: "payments",
    title: "Affordable Pricing",
    description: "Premium care made accessible with transparent costs.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface">
            The SmileCare Advantage
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {advantages.map((item) => (
            <div key={item.title} className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary mx-auto mb-6 ambient-shadow">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {item.icon}
                </span>
              </div>
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
