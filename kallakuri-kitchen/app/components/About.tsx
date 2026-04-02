export default function About() {
  return (
    <section className="py-24 md:py-32 bg-surface overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-surface-container overflow-hidden">
              <img
                alt="Chef Meenakshi"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbHG2CXWSTTV8fRkk715drX644Z8x9ng0FvBy56NgD-WRklKiz86P02Qb6QddswzwZ5DZB9hVkm2PRU0Zq8rfkcfTSBaQE6PCvqCZtm7Z0DIWprIuY1WMBmQBmHRhmJ9yNSiPcMpI3quvCIQdriJk2IOtJSQ7TDy0klu9MpZ4FUL3lKfeZmLZYbJk9eMSUU7HllYS8ffpbUsajUoKJbwkTcVJqFQUqFer5hfgpQwSm7O5B3DONEUitVBlyC0Lvjjs_wZB6jUDLRzzX"
              />
            </div>
            <div className="absolute -bottom-12 -right-8 md:-right-12 w-2/3 aspect-square bg-surface-container-high overflow-hidden border-[12px] border-surface">
              <img
                alt="Restaurant Interior"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxOCXLbBx4c62oUi9_C1Ip_-RdsTugC_Rfj_1I7eVuBG5ehMh-P3AnRO7WTSK47weDnijfbQqx-xQcZuL4B8QBXJya5cj5aVklWchPnydX6NHrb6VqB_Z4KywTM8Nml9O8jn1l6WX2ECTV4DrRexYXga7hfjyErKw157_hO9UqJwyDOh9UpXJsJZEGtw2ua8mLEO5ma2IbXwOFZRNStN4GcQ602Gl5DAGUzW89wF7IBRuYfjCkf-svFViJKCpntR2X1FR5282bj_-7"
              />
            </div>
          </div>
          <div className="lg:pl-12">
            <span className="font-sans text-primary tracking-[0.2em] text-sm font-bold block mb-6">OUR HERITAGE</span>
            <h2 className="font-serif text-4xl md:text-6xl text-on-background mb-8 leading-tight">
              Bringing Traditional Recipes to <span className="italic">Modern Presentation</span>.
            </h2>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
              Chef Meenakshi Sundaram spent decades mastering the ancestral spice blends of Chettinad and the delicate ferments of Malabar. At Kallakuri Kitchen, she translates these deep-rooted traditions into a modern visual language, ensuring every plate is both a memory and a discovery.
            </p>
            <div className="grid grid-cols-3 gap-8 mb-12 border-y border-outline-variant/15 py-8">
              <div>
                <div className="font-serif text-3xl text-primary mb-1">15+</div>
                <div className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Years of Craft</div>
              </div>
              <div>
                <div className="font-serif text-3xl text-primary mb-1">200+</div>
                <div className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Fusion Dishes</div>
              </div>
              <div>
                <div className="font-serif text-3xl text-primary mb-1">10k+</div>
                <div className="font-sans text-xs uppercase tracking-widest text-on-surface-variant">Happy Diners</div>
              </div>
            </div>
            <button className="font-serif text-lg text-primary border-b-2 border-primary pb-1 hover:text-primary-container hover:border-primary-container transition-all">
              Meet the Chef
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
