export default function About() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-surface relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        <div className="relative">
          <div className="aspect-[4/5] w-4/5 relative z-10 overflow-hidden shadow-2xl">
            <img
              className="w-full h-full object-cover"
              alt="Professional portrait of Meera Nair, founder of Aura Interiors, looking confident in an elegant charcoal blazer against a library backdrop"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTKBH3tr5ENTwqq-337IYwHYkjydFULFL61SzJ16EVwkj_KaXwQ3if5wsdnDSQ_6s0cE8GBXwb0-xWMqk_li6mIWXzS7cLHSg9p49ZqhO6nj4-DfXRnh6RDCJhDNGaLNkMsUHIEDTi--9wbRg-wWxejXn37eFEylsqI56rjcoDFQ5iVhIx-Bk5OJOMaBmNqO_4QlyO3ngsSAFkqfqadhCklI6QcCPCz4otWLjzdhcgxfewVpvlxxQKd7uH_5Y9bZx30ewuTqJc4q"
            />
          </div>
          <div className="absolute -bottom-12 -right-8 w-3/5 aspect-square bg-tertiary-container z-0" />
          <div className="absolute top-12 -left-12 w-3/5 aspect-square bg-surface-container-highest -z-10" />
          <div className="absolute bottom-8 right-12 z-20 bg-surface p-8 max-w-[240px]">
            <p className="font-headline text-3xl italic text-primary">
              &quot;A home is the soul made visible.&quot;
            </p>
          </div>
        </div>
        <div>
          <span className="font-label text-primary uppercase tracking-[0.2em] text-xs font-bold block mb-4">
            Founder&apos;s Philosophy
          </span>
          <h2 className="font-headline text-5xl text-on-surface mb-8">
            Meera Nair
          </h2>
          <div className="space-y-6 font-body text-on-surface-variant leading-relaxed text-lg">
            <p>
              With a career spanning two decades across the architectural
              landscapes of Europe and Asia, Meera Nair founded Aura Interiors
              to bridge the gap between traditional heritage and modern luxury.
            </p>
            <p>
              Her approach, often described as &apos;Royal-Rustic&apos;, favors
              the use of authentic, raw materials—reclaimed wood, honed marble,
              and artisanal metals—sculpted into sophisticated, contemporary
              forms.
            </p>
            <p>
              Meera believes that true luxury is not about excess, but about the
              intentional curation of one&apos;s environment to reflect a storied
              life.
            </p>
          </div>
          <button className="mt-12 font-label text-on-surface uppercase tracking-[0.2em] text-sm font-bold border-b-2 border-primary pb-2 hover:text-primary transition-colors">
            Our Story Continues
          </button>
        </div>
      </div>
    </section>
  );
}
