export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          alt="Stunning luxury manor interior with vaulted ceilings, large arched windows, velvet upholstery and warm ambient golden hour lighting"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe602Y7bFch9k9B4p8Jv3facNdQVlcAJCrb1ZCrb0qlyr-yG-ReROLznH2JCnvHP1q0VTBpVMxgCYFtGgqd-Kn4Lgj6W-IKOMsnw2ejsQ0WpUeEuammIgmOTkwVdN49pzd6HB8Rav1zN7avV54PT6PLa8eovJYGtBVVHfn2lddinaHcW0JNMsgD44y4NG_5HnQzaHB3kWiAlKHtZRKCAgbwkp3HbuHM9EK03uXFdue5ffVYHJSGPjjYK4DnLEysroxwbE4grd2bKEk"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10 px-6 md:px-12 lg:px-24 w-full">
        <div className="max-w-5xl">
          <p className="font-label text-white uppercase tracking-[0.3em] text-sm mb-8 font-semibold">
            Heritage Modern Interiors
          </p>
          <h1 className="font-headline text-5xl md:text-8xl text-white leading-[1.1] tracking-[-0.03em] font-normal hero-text-shadow">
            We Design Spaces — <br />
            <span className="italic">That Tell Your Story</span>
          </h1>
          <div className="mt-12 flex gap-8 items-center">
            <button className="gold-gradient text-on-primary font-label font-bold uppercase tracking-[0.1em] text-sm px-10 py-5">
              View Our Manor
            </button>
            <div className="w-32 h-[1px] bg-white/40" />
            <span className="font-headline text-white italic text-xl">
              Curated by Meera Nair
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
