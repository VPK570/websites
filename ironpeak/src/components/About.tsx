export default function About() {
  const features = [
    { icon: "fitness_center", title: "State of the Art Equipment" },
    { icon: "science", title: "Science Based Programs" },
    { icon: "restaurant", title: "Nutrition Guidance Included" },
    { icon: "schedule", title: "Open 5am to 11pm Daily" },
  ];

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="relative group">
            <div className="absolute -top-4 -left-4 z-0 h-full w-full border-2 border-primary-container opacity-30" />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQQaZLAd8yTCtD3izLXEMKJrjSfbJdo86T3qjEXn3hVjd_mogEc2ncgfYS20CbTkWp_nZMiG0DzfMyKCVlPXBJwAFI_lLIs7CBExeWOUW3F-zPy1a8fGYb6rSTcUxgyewmhSb6ittnjOL1tCAg-MnEwGcpyztgT5_BsmzUKmacnzi9TEGNVDRfRLy_ZFjg-43OFz3bS--C0C0P11NjiRUNJLxGuqzTrN2h5WJB9GftbwrxnrL5EGysZpmTWS1djQPnb79LJv2sEQMh"
              alt="Gym Equipment"
              className="relative z-10 aspect-square w-full object-cover"
            />
          </div>
          <div className="space-y-8">
            <div>
              <span className="mb-4 block font-headline text-sm font-bold uppercase tracking-widest text-primary">
                Who We Are
              </span>
              <h2 className="mb-6 font-headline text-5xl font-black uppercase leading-none tracking-tighter md:text-6xl">
                Built for People Who Take It Seriously
              </h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                IronPeak Fitness was founded on the principle that strength is
                the foundation of all human performance. We don&apos;t do
                gimmicks. We don&apos;t do shortcuts. We provide the atmosphere,
                the gear, and the science-backed methodology to help you shatter
                your limits.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              {features.map((feature) => (
                <div key={feature.title} className="space-y-2">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    {feature.icon}
                  </span>
                  <h4 className="font-headline text-lg font-bold uppercase tracking-tight">
                    {feature.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
