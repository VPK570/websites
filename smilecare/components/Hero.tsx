import Image from "next/image";

export default function Hero() {
  return (
    <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <span className="text-primary font-label text-sm font-semibold tracking-[0.1rem] uppercase mb-4 block">
            Welcome to Premium Dental Care
          </span>
          <h1 className="text-5xl md:text-7xl font-headline font-extrabold text-on-surface leading-[1.1] mb-6 tracking-tight">
            Your Smile Deserves the{" "}
            <span className="text-primary">Best Care</span>.
          </h1>
          <p className="text-lg text-on-surface-variant max-w-xl mb-10 leading-relaxed">
            Experience world-class dentistry in the heart of Chennai. From
            routine checkups to complex aesthetic restorations, we blend
            clinical excellence with a soothing hospitality-inspired
            environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              className="bg-primary text-on-primary px-8 py-4 rounded-xl font-semibold text-center hover:bg-primary-container transition-all ambient-shadow"
            >
              Book an Appointment
            </a>
            <a
              href="#services"
              className="bg-surface-container-low text-primary px-8 py-4 rounded-xl font-semibold text-center hover:bg-surface-container-high transition-all"
            >
              Explore Services
            </a>
          </div>
        </div>

        <div className="relative lg:h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl transform -translate-y-12" />
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6MH1e_OnU9iWZaIlMFxJjhTjUArGCK6GsTdi7szwu_ylN9Xsl-4ofifd2GqCDID8hXyhfb3gXdnYLDB_cpueTemqJ3gq_WPSoaoUHske7IOTyz3AG5l4w-0R63mgVMfLAAgn2YPmBlNzPX_kjaEeKVlwIAIFW2M8zl273RP49XLczgDQW45lt24VF1dLzpP_BI_oGZoL-p63fX-dPzNI-xZcwMxiRFrOZOXpKHLNLFd9kFR7C_PE_PFxCjNZINXBSvv7Z18m-kg"
            alt="Modern clean dental clinic interior with high-end equipment"
            width={600}
            height={500}
            className="relative z-10 w-full h-[400px] md:h-[500px] object-cover rounded-[2rem] shadow-2xl border-8 border-white"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </header>
  );
}
