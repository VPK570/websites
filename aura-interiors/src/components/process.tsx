const steps = [
  {
    numeral: "I",
    title: "The Consultation",
    description:
      "A private dialogue to uncover the nuances of your lifestyle and aspirations.",
  },
  {
    numeral: "II",
    title: "The Masterplan",
    description:
      "Developing the architectural blueprint and sensory palette for your space.",
  },
  {
    numeral: "III",
    title: "The Curation",
    description:
      "Sourcing artisanal materials and bespoke furniture from our global network.",
  },
  {
    numeral: "IV",
    title: "The Reveal",
    description:
      "The final installation where your story is physically manifested in every detail.",
  },
];

export default function Process() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-surface-container-low">
      <div className="text-center mb-24">
        <h2 className="font-headline text-5xl text-on-surface">
          The Aura Method
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
        <div className="hidden md:block absolute top-12 left-0 right-0 h-[1px] bg-outline-variant/30" />
        {steps.map((step, i) => (
          <div key={i} className="relative">
            <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center text-white font-headline text-2xl mb-8 relative z-10">
              {step.numeral}
            </div>
            <h4 className="font-headline text-2xl mb-4">{step.title}</h4>
            <p className="font-body text-on-surface-variant">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
