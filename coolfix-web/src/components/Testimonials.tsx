const testimonials = [
  {
    name: "Anand Krishnan",
    location: "AC Repair Service in Adyar",
    text: '"Super fast service! My AC was leaking water in the morning. Called CoolFix at 10 AM, technician Ravi arrived by 11:30 and fixed it. Professional and clean work."',
  },
  {
    name: "Meera Venkatesh",
    location: "Fridge Service in Anna Nagar",
    text: '"Very transparent with the pricing. My fridge was not cooling properly. They explained the compressor issue clearly and gave a fair quote. Highly recommended."',
  },
  {
    name: "Suresh Kumar",
    location: "Multiple Services in Velachery",
    text: '"I have been using CoolFix for 3 years now for my washing machine and water purifier. Consistent quality every time. No hassle service."',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-heading text-4xl font-extrabold text-center mb-16">Customer Voices</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-surface-container-lowest p-8 rounded-3xl relative">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-16 h-16 text-primary/10 absolute top-4 right-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
              </svg>
              <div className="flex text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <p className="text-on-surface font-medium mb-8 italic">{t.text}</p>
              <div>
                <div className="font-bold">{t.name}</div>
                <div className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">{t.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
