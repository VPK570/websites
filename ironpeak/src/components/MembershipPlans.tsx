const plans = [
  {
    name: "Basic",
    price: "₹1,499",
    features: [
      { included: true, text: "24/7 Gym Access" },
      { included: true, text: "All Equipment Access" },
      { included: true, text: "Locker Room & Showers" },
      { included: false, text: "Group Classes" },
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹2,499",
    features: [
      { included: true, text: "Everything in Basic" },
      { included: true, text: "Unlimited Group Classes" },
      { included: true, text: "Nutrition Consultation" },
      { included: true, text: "Monthly Body Composition" },
    ],
    highlighted: true,
  },
  {
    name: "Elite",
    price: "₹4,499",
    features: [
      { included: true, text: "Everything in Pro" },
      { included: true, text: "4 PT Sessions / Month" },
      { included: true, text: "Laundry Service" },
      { included: true, text: "Private Locker" },
    ],
    highlighted: false,
  },
];

export default function MembershipPlans() {
  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl mb-16 px-6 text-center">
        <h2 className="mb-4 font-headline text-5xl font-black uppercase tracking-tighter md:text-7xl">
          Membership Plans
        </h2>
        <p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">
          Flexible access to elite training
        </p>
      </div>
      <div className="mx-auto max-w-7xl grid grid-cols-1 items-center gap-8 md:grid-cols-3 px-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative space-y-8 ${
              plan.highlighted
                ? "z-10 border-2 border-primary bg-surface-container-high p-12 md:scale-110"
                : "border border-white/5 bg-surface-container-low p-10"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 font-headline text-[10px] font-black uppercase tracking-[0.2em] text-on-primary">
                Most Popular
              </div>
            )}
            <div>
              <h3
                className={`mb-2 font-headline text-2xl font-black uppercase ${
                  plan.highlighted ? "text-primary" : ""
                }`}
              >
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1">
                <span
                  className={`font-black ${
                    plan.highlighted ? "text-5xl" : "text-4xl"
                  }`}
                >
                  {plan.price}
                </span>
                <span className="font-label text-xs uppercase text-on-surface-variant">
                  /Month
                </span>
              </div>
            </div>
            <ul className="space-y-4">
              {plan.features.map((feature) => (
                <li
                  key={feature.text}
                  className={`flex items-center gap-3 text-sm ${
                    feature.included
                      ? ""
                      : "text-zinc-600"
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-lg ${
                      feature.included ? "text-primary" : "text-zinc-600"
                    }`}
                  >
                    {feature.included ? "check_circle" : "cancel"}
                  </span>
                  {feature.text}
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-4 font-headline font-bold uppercase tracking-widest transition-all ${
                plan.highlighted
                  ? "bg-gradient-to-br from-primary-fixed-dim to-primary text-on-primary hover:brightness-110"
                  : "border-2 border-white/10 hover:bg-white hover:text-black"
              }`}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
