const trainers = [
  {
    name: "Arjun Selvam",
    role: "Lead Strength Coach • 8 Yrs Exp",
    description:
      "Specialize in powerlifting and high-intensity metabolic conditioning.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuACCbc7RD55oRN_-sT0_X1R_yDRAt7IGcx2mzTfvhNlc0FrcRLmHtWdsFeW5K72OjcKRaISPofke0YRaT1qXi9NRDtqtQn-7nBh4AFuZu_mVGZgg4fK0SEbq0ybTyxxgl8Bf4e4SqeoBZWAns0S3n5V4wPwWvRfh0gP1FZ_e57FTIv6Lo7ve50FeG4kuZ_PcGkHyAy9FaQHDQcPeQ7CHOQSnuFD1SL6uN06uvXNyiH2xkfQeYMofLixepp5t7cdjbKwkBz0V6nqW0zk",
  },
  {
    name: "Priya Nair",
    role: "Functional Movement Expert • 6 Yrs Exp",
    description:
      "Bridging the gap between athletic performance and daily functional mobility.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDH6IybTJmKiYaxWgvOTGWg6D2wKhoBNQyCbftN1eBZAFSD39WXJiwqLlIUDwPmJDXPEheuec7_e-sbq8oI5fPvr5ShyaB-MAmXXS4asPYR-yW64PzfeHavOPYgpdDN_ZanpQz78hh8tox0F9H64FdKayhE-TKxuctiviwTBWGCQ6S1jBGYy_Mu7UUvTxXJFhfEDy53mns4c0QKIarJeYsKLDnwQrkQ5b-YZJdZiTuKQvbYUPnsHyHW1nlFzqrhI5mckqlrJyOY-dca",
  },
  {
    name: "Karthik Rajan",
    role: "Hypertrophy Specialist • 10 Yrs Exp",
    description:
      "Dedicated to the science of muscle building and aesthetic symmetry.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC2mVWpjM8kEI0YqP61FGMZvVKhnv5trhUwIH4ER_R3xni4IP81l_BdVpF8WXnoB42b4C7h7FKhcIeRGv9ou6YJIsJLyj8_amKltQw7p8CbuKU6z4xivdmk3Xx4704tx6s5l-b-j82GPcuJtCurIBWeTnQVkz1GaEfuh3Yf3KwQQ4-AhE6-CZ3vk9WpEcLQE-aBeNgOIg0qUAl0J93tYiIF9xmqsGDjW9v6XmlC9035zCkneT24ITpGUhmoQUFxrgJQu2GRU5MvtMav",
  },
  {
    name: "Divya Menon",
    role: "Yoga & Mobility Coach • 5 Yrs Exp",
    description:
      "Focused on recovery, breathwork, and lengthening the athletic body.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBu4KxLBtNdQXj0qy9MFWOFBJV5EZZSbEpQzn5u1Q8ZNWZBPrPls3k3Q0ducby4FN24czvrPla7nCOc3mvsEY6UtvkyAyNmlu6lEXoMzSfC3Wi-H7v4_1P4_M1UOJiDwtMqQQ2r6KOXwjAYvqBFNhXg_6GtpVmRxqjMqSAnzB-vdVJRBkd2p4Y1Oluiw7ZC5M7dDe1jcGIFt61EaTupAxT5KrkN8hXORl6AnuLJL25XYa9deScMpo2rp7i91RXYxoOHgG8idTPvu8VL",
  },
];

export default function Trainers() {
  return (
    <section className="bg-surface-container-lowest py-24">
      <div className="mx-auto max-w-7xl mb-16 px-6 text-center">
        <h2 className="mb-4 font-headline text-5xl font-black uppercase tracking-tighter md:text-7xl">
          Elite Coaches
        </h2>
        <p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">
          Mentored by the best in the industry
        </p>
      </div>
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 px-6">
        {trainers.map((trainer) => (
          <div
            key={trainer.name}
            className="group relative overflow-hidden bg-surface-container transition-transform duration-300 hover:-translate-y-2"
          >
            <div className="absolute left-0 top-0 h-1 w-full bg-primary origin-left transition-transform duration-300 scale-x-0 group-hover:scale-x-100" />
            <img
              src={trainer.image}
              alt={trainer.name}
              className="aspect-[3/4] w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
            />
            <div className="p-6">
              <h3 className="mb-1 font-headline text-2xl font-black uppercase">
                {trainer.name}
              </h3>
              <p className="mb-4 font-label text-xs uppercase tracking-widest text-primary">
                {trainer.role}
              </p>
              <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
                {trainer.description}
              </p>
              <div className="flex gap-4">
                <span className="material-symbols-outlined cursor-pointer text-lg text-zinc-500 transition-colors hover:text-primary">
                  share
                </span>
                <span className="material-symbols-outlined cursor-pointer text-lg text-zinc-500 transition-colors hover:text-primary">
                  mail
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
