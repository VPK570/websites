const testimonials = [
  {
    name: "Rajesh Kumar",
    text: "Dr. Priya is incredibly professional and gentle. I was very nervous about my root canal, but the experience was completely painless. Highly recommend SmileCare!",
  },
  {
    name: "Sneha Reddy",
    text: "The best dental clinic in Chennai. The equipment is very modern and the staff is super helpful. My teeth whitening results are fantastic.",
  },
  {
    name: "Arjun V.",
    text: "Very transparent pricing and excellent clinical care. I got my invisible aligners from here and the entire process was smooth and efficient.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface" id="reviews">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-label text-sm font-semibold tracking-[0.1rem] uppercase mb-2 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-on-surface">
            What Our Patients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="bg-surface-container-lowest p-8 rounded-2xl ambient-shadow border border-outline-variant/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-0.5 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-on-surface-variant italic mb-8 leading-relaxed">
                  &quot;{review.text}&quot;
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div>
                  <h5 className="font-headline font-bold text-on-surface">
                    {review.name}
                  </h5>
                  <p className="text-xs text-on-surface-variant font-medium">
                    Verified Patient
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
