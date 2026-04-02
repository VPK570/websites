const programs = [
  {
    icon: "weight",
    title: "Strength & Powerlifting",
    description:
      "Master the big three and build unyielding functional strength with our power racks and specialized bars.",
  },
  {
    icon: "bolt",
    title: "HIIT & Cardio Blast",
    description:
      "High-intensity intervals designed to maximize metabolic rate and torch body fat in under 45 minutes.",
  },
  {
    icon: "directions_run",
    title: "Functional Fitness",
    description:
      "Train for life with movements that improve mobility, balance, and real-world athletic power.",
  },
  {
    icon: "person",
    title: "Personal Training",
    description:
      "1-on-1 elite coaching tailored specifically to your physiology and performance goals.",
  },
  {
    icon: "groups",
    title: "Group Classes",
    description:
      "Join a tribe of dedicated athletes in high-energy sessions that push you to do more together.",
  },
  {
    icon: "self_improvement",
    title: "Yoga & Mobility",
    description:
      "Recovery is part of training. Improve your range of motion and mental focus with expert yogis.",
  },
];

export default function Programs() {
  return (
    <section className="bg-surface-container-lowest py-24">
      <div className="mx-auto max-w-7xl mb-16 px-6 text-center">
        <h2 className="mb-4 font-headline text-5xl font-black uppercase tracking-tighter md:text-7xl">
          Training Programs
        </h2>
        <p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">
          Choose your discipline and conquer
        </p>
      </div>
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-3 px-6">
        {programs.map((program) => (
          <div
            key={program.title}
            className="group relative border border-white/5 p-12 transition-all duration-300 hover:bg-primary"
          >
            <span className="material-symbols-outlined mb-6 text-5xl text-primary transition-colors group-hover:text-on-primary">
              {program.icon}
            </span>
            <h3 className="mb-4 font-headline text-3xl font-black uppercase transition-colors group-hover:text-on-primary">
              {program.title}
            </h3>
            <p className="mb-8 text-on-surface-variant transition-colors group-hover:text-on-primary/80">
              {program.description}
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 font-headline font-bold uppercase tracking-tighter transition-colors group-hover:text-on-primary"
            >
              Learn More{" "}
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
