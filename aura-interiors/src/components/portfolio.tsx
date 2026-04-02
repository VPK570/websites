const portfolioItems = [
  {
    title: "The Emerald Wing",
    aspect: "aspect-[4/5]",
    offset: "",
    alt: "Opulent living room with dark wood paneling, velvet sofas, and a large golden chandelier in a heritage manor style",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3jpKqNGz_2T-W8pLKoDcx-CAP1vGasxDefmXDxkftABXPu7l9ofjbhIg-y5EjOzi6otMRC_mbRudAtfnJ0stV_QPdyY_nb9FZnnLqL7B48BvoIp6wxC350xngAL1gnImgfNjwbTmetBRXuZhDLIjsSJfEbTUOOH00-JNay2-72pD6ekf_OL6wIl61dZr5VYI6N70fKAl8qIlxhBlhGHZW73j5m1ELkGMdrfl3KOFwQ5m4WPXQhipcwEHa-76GmkD-u35fMYQzd6eo",
  },
  {
    title: "Hearth & Heritage",
    aspect: "aspect-[4/6]",
    offset: "md:mt-24",
    alt: "Rustic modern kitchen with marble island, terracotta flooring and copper cookware hanging from oak beams",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyE59s-Rjm-EW4ey7_Lgfcqfmzh59k9TiiXA0Ce4wsUPQORTa_L59jOMEqornuD9ysQBCFyvlYrkJK5pwPo2bWBHxtLUTXZkiADhKRL2d42AWlFYqDBmMFdS_Yn_d1yJQVObugf1J5zoT7J2tvdCiChUPzUnLp5Vyj3EVxRzY_EWYZELSiYDRGOVDIjZEZgYkFA54GwhHdrkxAIYuOmMXQy2ghA--C8ie8U-cTWK3E8aKtuTsG2mEkWi-dK0zRYHqFSf4et8tZ5Q0g",
  },
  {
    title: "Nocturne Suite",
    aspect: "aspect-[1/1]",
    offset: "",
    alt: "Serene bedroom with ivory linen, dark charcoal walls, and antique gold bedside lamps for a royal sleep experience",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuATk1kDh2SK_iGeU1OWfWhM8LWHYsUVxhrMunD-Dk6QkkE0ZgGMClN6i0BeCfhy2XsrmQ9l3Yr8a8lxib2yWRc3mT1-XXwuN9zoB0bjQ03HFnGocLdbvJAxyx8Av75QaZTFIG4HQa6gnV5sza9rdluic8u_-zejzRBkpBwgqksCqm93GqPQbUA3YfuDeyLovSUWVFVKKYYHRi3_lrriPJpla9zAE7my4kpeExrL4izJIu7LZfXrWtfclY20APgVC4_l5f3Oy7hQE6jM",
  },
  {
    title: "Imperial Entrance",
    aspect: "aspect-[1/1]",
    offset: "",
    alt: "Grand entrance hall with a black marble floor, white columns, and a large classical painting on the wall",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVSIzgk1d1b2y-Fc-3suXkqYU6EKcy59StGK61x1iD624zd0qY4gSZ5Yc00x9rrzt_eCHq9Vvk6zfLodGKlAvXdtvqgGFE1F9IGNVQxGdp0NY6YOy4DBBcE2hnbOtlVS5SbhCxRjfNcA4rVpYvVv5hM5_worssr_j7t2bFiC03thYUOa8CxYhkQi-Lhdl1-_pnLyasSDDUH4EuizgWSzSLx_KamwSkv-vO2xty_6QjPg9WAqWrkSvRM7bSfGznNLZ6INO7aQf1e01V",
  },
  {
    title: "The Banqueting Hall",
    aspect: "aspect-[16/9]",
    offset: "md:-mt-12",
    alt: "Luxurious dining room with an oak table for twelve, gold-plated cutlery, and atmospheric candlelight",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNFJrQlS9yR-05xQ4wxYi5uPJg8yzGslmhY-IxQ4iLRMOZzyKwLh2Ootr1_uSzSwrZFEa3TADBdfOM4Kn263xBrpoyIDHwGrD14fQJXDk360l9m5i2ULGZWvA9tPIhbu3lPVFp-VTQu0I-wyLSIpziP_PCyeFddkrjtEf_nndFb8-Q07pnATvlj9OE9p8msa7Io7S_EtJH7f5VGB5Wtk22rAbZZlFy6GDCx7h8MyZNDnyU-C5Tljmx6MfTLopElNMBb_QvgmePMZfN",
  },
  {
    title: "Artisan Closets",
    aspect: "aspect-[4/5]",
    offset: "",
    alt: "Detailed close up of a bespoke dark wood cabinet with intricate gold leaf carvings and crystal knobs",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBYRWPoYHSmBN9Ur89IuxzL7jOWkq_cNbIuoi-RK0EHaRfh4S2h2yS9iy0G38Rld7X9mUCIYk2B-KJ4PtQGEiILNIxfv26HipT5ZS4Odfs1535e2_MSUt65u07IKexqFwvtw2sKqTu8hz9kTid_oVQJEiHQC5FxY3h5NGEoKzGWEcUm61R2iwkEp1t8pbjgViN0G0yZSiR1MS6L_jiKHvH1iNrzsc_XSmOm4n5CPADUUW9EF1rcO9myWgqCPFq0ZsJIx3jmzEmGT0D",
  },
  {
    title: "The Copper Spa",
    aspect: "aspect-[1/1]",
    offset: "",
    alt: "Luxury bathroom with a copper freestanding tub and dark slate tiles under a circular skylight",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBb9M7ZBuZXpjq1rcXXWVHiTHx19JrnKLbtUvsWjJsBqMSTFf5VMQqk4kKmWMAIg9h1Q1cLEXVBxGt78i2wAIYMneq0M2ul1Z-F2_tkPtcF5K-gTXLSVAnhndh1ibRDFrWQ1C6VjwUJvNsUSbJKopePAJyhGNC15EWm6eGS17zBJTRRkxgKer0OpjPvEcwMfBMRutkdknem8a1urRfZDrYZIbliPFaovOxiDHuUWEKp3vFc5F5pHg18BAi74lmX5naQzZ0UcsWna26I",
  },
  {
    title: "Sovereign Library",
    aspect: "aspect-[4/5]",
    offset: "md:col-start-2",
    alt: "A library study with floor to ceiling bookshelves, a leather wingback chair, and a Persian rug",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxA-HTTcMQB9mIi9VYrwqkpQZpCjBRr07ZKzsDEZA1syIlk2xEpKII1Y8DiMR4bNvPgreFLd313QxdSoySz8aEXU14R1g0c-2otCJsUEXIzRVuA_LVjCfaBUBIZ-q3ibZPTwvxKFNaGL646S3S7uCLVw9gSzBfLEwgT9CnguWq8beCK5cnpNDxF9ALy6xHsk9NEXju0xfSZjQQp4hwn5f8qaEz5kEJ-tKaqf64MEj9naDcw3hV4_3TTiMvPB28zVwzc6cCkPfTz_2g",
  },
  {
    title: "Al Fresco Manor",
    aspect: "aspect-[1/1]",
    offset: "md:-mt-24",
    alt: "Outdoor terrace with stone fireplace, wrought iron furniture, and views of a manicured royal garden",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1w1foi-xlAe5H5iOLfV-olyCSePFotFXk7HIlSFm1FkbEd5-12Fe6DCwO9GVQeah666SzlaaElHmsuufF0V--Bc-EicJalHlFy3Pw4_ah4ZhHKzHOIfNwiM4Rphv_iKC1o_SNg6xd2U_i78btI1DkwUnnsvxSf7b4OWazTFWNcErVztx0sDyy5VQUcCKBU1oJlvnPm7xh1KkKdteeimaz5dACJjhYct2ytfbNbFUeaFIRqeV8Zaf3_T3N_i8z3V9XEQxmjBecE_90",
  },
];

export default function Portfolio() {
  return (
    <section className="py-32 bg-surface">
      <div className="px-6 md:px-12 lg:px-24 mb-20 text-center">
        <span className="font-label text-primary uppercase tracking-[0.2em] text-xs font-bold block mb-4">
          The Collection
        </span>
        <h2 className="font-headline text-5xl md:text-6xl text-on-surface italic">
          Our Portfolios
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {portfolioItems.map((item, i) => (
          <div
            key={i}
            className={`relative ${item.aspect} overflow-hidden group ${item.offset}`}
          >
            <img
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt={item.alt}
              src={item.src}
            />
            <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span className="font-headline text-white text-2xl border-b border-white pb-2">
                {item.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
