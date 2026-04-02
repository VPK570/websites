export default function Contact() {
  return (
    <section className="py-24 bg-surface-container" id="contact">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="font-serif text-5xl mb-12">Visit Us</h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <span className="text-primary text-2xl">📍</span>
                <div>
                  <div className="font-bold uppercase tracking-widest text-xs mb-2 text-on-surface-variant">The Address</div>
                  <p className="text-xl font-serif">14, Chamiers Road, Alwarpet,<br/>Chennai — 600018</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-primary text-2xl">🕒</span>
                <div>
                  <div className="font-bold uppercase tracking-widest text-xs mb-2 text-on-surface-variant">Opening Hours</div>
                  <p className="text-on-surface mb-1">Lunch: 12:00 PM — 03:00 PM</p>
                  <p className="text-on-surface">Dinner: 07:00 PM — 11:00 PM</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-primary text-2xl">📞</span>
                <div>
                  <div className="font-bold uppercase tracking-widest text-xs mb-2 text-on-surface-variant">Get In Touch</div>
                  <p className="text-xl font-serif mb-1">+91 44 2435 8890</p>
                  <p className="text-on-surface">hello@kallurikitchen.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative bg-surface p-4 shadow-xl border border-outline-variant/10">
            <div className="aspect-square bg-surface-container-highest flex items-center justify-center grayscale overflow-hidden">
              <div className="text-center p-12">
                <span className="text-4xl text-outline mb-4">🗺️</span>
                <p className="font-sans text-sm uppercase tracking-widest">Interactive Map Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
