export default function Testimonials() {
  const testimonials = [
    {
      name: "Lakshmi Venkataraman",
      text: "\"The Truffle Podi Idli is a revelation. I've lived in Chennai my whole life, and I've never tasted something so familiar yet so new.\""
    },
    {
      name: "Rajesh Subramaniam",
      text: "\"Exceptional service. The ambiance at night is truly magical. Perfect for our anniversary celebration last week.\""
    },
    {
      name: "Anita Desai",
      text: "\"Chef Meenakshi has a gift for balance. The spice in the Lamb Curry is bold but never overwhelming. A culinary masterpiece.\""
    }
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <h2 className="font-serif text-4xl mb-16">Stories from Our Guests</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t) => (
            <div key={t.name} className="p-8 bg-surface-container-low text-left italic relative">
              <span className="text-outline-variant/30 text-6xl absolute -top-4 -left-2">"</span>
              <p className="text-on-surface mb-8 relative z-10">{t.text}</p>
              <div className="flex items-center gap-4">
                <div className="font-bold text-sm uppercase tracking-widest">{t.name}</div>
                <div className="flex text-primary-container text-xs">★★★★★</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
