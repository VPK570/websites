export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center px-6">
      <div className="absolute inset-0 z-0">
        <img
          alt="Restaurant Ambience"
          className="w-full h-full object-cover hero-zoom brightness-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSGdXa9ITVAUIkO1VWf0tt0FsUY8-IrhAto8ABBPFMJSvEwNagiP9pGOiVFLTyGodwOYqzEECu8SRtOrlO7ONV_sCjELjUxzLXvBWkxVEoLREcEfVc8YTghs0MwDi2xVNB8taRMIW1wFBBQHGgB_qzM-bimVIKF_1eK6K73mxxkbZNeKP4InXlf4Evyz13BYyzqkOkQ7DwBKNe83hf_q1e4uRcE7LVaSk00ygy33QvDX1iK5R7iksifU9bQfo-llbqgreejoCeQJx2"
        />
      </div>
      <div className="relative z-10 max-w-4xl">
        <h1 className="font-serif text-5xl md:text-8xl text-surface mb-6 tracking-tight">
          Where Every Dish — <br/><span className="italic font-light">Tells a Story.</span>
        </h1>
        <p className="text-on-surface-variant text-lg md:text-2xl mb-12 font-light max-w-2xl mx-auto leading-relaxed">
          Authentic South Indian flavors, reimagined for the modern table. Experience the heritage of Chennai with a contemporary soul.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a className="w-full md:w-auto bg-primary-container text-on-primary-container px-10 py-4 font-bold text-lg hover:brightness-110 transition-all" href="#menu">
            Explore Our Menu
          </a>
          <a className="w-full md:w-auto border border-outline-variant/30 text-surface px-10 py-4 font-bold text-lg backdrop-blur-sm hover:bg-surface/10 transition-all" href="#reservations">
            Reserve a Table
          </a>
        </div>
      </div>
    </section>
  );
}
