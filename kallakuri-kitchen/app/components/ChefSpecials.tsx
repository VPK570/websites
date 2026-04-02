export default function ChefSpecials() {
  return (
    <section className="py-24 bg-on-background text-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 text-center md:text-left">
          <span className="font-sans text-primary-container tracking-[0.2em] text-sm font-bold block mb-4 uppercase">The Signature Selections</span>
          <h2 className="font-serif text-5xl md:text-7xl leading-tight">Chef&apos;s Masterpieces</h2>
        </div>
        <div className="space-y-32">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-3/5 aspect-[16/9] overflow-hidden">
              <img
                alt="Chettinad Lamb"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJY6HvFmUrRhII-2ZCO2KzadtM-CGw9hI_4pr1cRrpH0VGI2dGyE72ZmirydFWaihY-9SBuRG078RulNA2aSjRlhlL4ERSrVZywO-a7x26p6YyOgmAIQ4fB8S40S_9Z7irTt04zjOCixVs7B3lw28yCQbr4BOG1tFhuOER3TSlK8Lga1XAcDTmEL0OjoOnyAESTsHLIJen1PrJWhExRAoc4evtpGZ68l1DkXkEIdRV5fsOkPkk_FUEh_dXrPXUnY6Urez5tTkN4Y9"
              />
            </div>
            <div className="w-full lg:w-2/5">
              <h3 className="font-serif text-4xl mb-6">Slow Cooked Chettinad Lamb Curry</h3>
              <p className="text-surface-variant text-lg leading-relaxed mb-8 italic">
                A tribute to the heart of Tamil Nadu. Tender lamb shank simmered for 12 hours in a stone-ground masala of poppy seeds, kalpasi, and sun-dried chillies.
              </p>
              <div className="text-primary-container font-serif text-2xl">₹ 1,150</div>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
            <div className="w-full lg:w-3/5 aspect-[16/9] overflow-hidden">
              <img
                alt="Meen Moilee"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBueiegp0aRXzESND6tM3SNsSEBTj469K1BOEZthqeQZVou5x3uA6bvhL2m9cJG3DIW4cSxCF3neqtAQxSRKedCdaZ_E9LMb4WtSdGARh-eJQ4OcuwrlbXpV6rT0Tlz-u3frn2bB-Nz_T43ZlWrPjiAm0WPbUkjf1rtmzpsY8Ts8B6QjIMqgU3-o48OmHRZ0FEEt8FHuVJ5JaC7vMAP6NqnvOfazo4pV-YdCdNo4D87173qL_0Jd3m-92zmS4dx_BZ3ZZ27janLFf-V"
              />
            </div>
            <div className="w-full lg:w-2/5 text-right">
              <h3 className="font-serif text-4xl mb-6">Sea Bass in Turmeric Silk</h3>
              <p className="text-surface-variant text-lg leading-relaxed mb-8 italic">
                Pan-seared Chilean sea bass nestled in a velvet pool of coconut milk, ginger, and raw mango infusion. A delicate balance of tropical warmth.
              </p>
              <div className="text-primary-container font-serif text-2xl">₹ 1,425</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
