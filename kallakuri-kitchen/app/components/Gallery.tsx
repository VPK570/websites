export default function Gallery() {
  const images = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDWN-mgbd1fCOlDdnz2-sHst5P-FH--WH5TLyve0GZsuYNhaTq1pum_0GZ29wdrXwlHDPIIgB0BxHa527hQm6-JNm75DgfD_5i4GDaVVOuITlkICufomlizxIdpguIvaBcPyeFU3rK-3NcON5JA2RoFrG6g8lagCtxHh5mZ9-oD1WU12gI0i07nSGHMK0xuHgHvIIWSvLD0hJOe9dUbVTpFbjVv7AwpYAeAzONiWymKBysum4IoE7xLP8KRvcI4kAoEqavrs7mW96Al",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAqCIkn3V8QOv1kDgiCHcixJZPNcKl6U0bhHEhfqTByi0RBpzkvur3lIN3MttsryCTYtdR2f2KnIuBr4lZAuWXjdDIuis6QigDhqhfo35dTm7ZEYaEHiZMCXp4W90h8b2Y0T8cd4M8_F3vDmYpOR6I_4hu6cVAv-eoJ4J8SOV4s3Zq_ajt9o3_BoTPbjJTsZTZtYckx4-ozdSWCyBpY3j2L9cQKOzxV2qImwy8UJoNfGxMLUbTCtCnhXUaG6sJ7JzNHejA7xTHjgNr7",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD20ai4RxfmourwHjhCO9eiOR-t45pOxjv7gZ2KoRvPpRdi8M6GGyoCR_TtDuxub-aq6Dse-t1mNutnKg3zXwO12v20bf4lXaIm0-tSFIW9yP9BvuiW-YlqeYBS8vneY0StepOpGBivrZt7ccxe1q6DbecdVG9rPB6BqeVl-vb_cstOYfI06M4YWXob4y7VedWoDFv-uHNLid-VsOqM6LCAVTIX1EZ6s0v1HXjmph0Q51FpvFklJ2IldhM4XgFrNmqhKryvwQl5AAYe",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAcahg4-8U6Rw_a-Yc6nf1fFBs3PJKeOJYuiKi-fGhMwspEaIlA3IAdVs1J7CB7FQvnf5MzznWBFl8ujCCxPWkC0lXExnXNe4Rljceoo_ed-OhwbUHTBBd_N4I6UmPqcezHUZOJF-rYZHA78_DXtSSs_VlrDlVsTXbL98MFpZSEwtFnesvOeuQJXy8Gfuq1ntQNlsTeTM1vPFYGbsKsUiMPug6bz6VGTuwWjC0abXe75a3dqxFNTjIdSN1OoIJHBWS1Bsr4w-FbJMkt",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDfi_F7iYl3Q6k7FJ7GvvR33Am3PwtcXznGoy1sRJoPnRe9-0L1GXJNQI2OaT03e7TpXoEZzq41FlRZOKCGMBVOw5chWkhqMGsAU6huFvikFsd5Rc9_3YLMU_y6ETcHUs2HBFGO1qrQPuC-TqKt9zIUJWpTkAyrkeKRkGyESZjdZuRGSm7E20UTneR1vcG0CFJHUmN12v7pp0SP7_iAJM1eaHA984K4pldL8mLcU-VXyqpOEc3MexsCKKfTRZuADjLsJi0q3fWpJQWi",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAdZpDzO-LwYobLOwDZ77nzjeJySkQ_cN-EhZYS2WJmpvWD4Cs9n3McM_7l-frjWgs4Pmn34PcXA0OTBiZ_yWHx99CiRQ-LPcyOtvpmZQnJyNdIw0w3l9nKTijXEWjGxH5jxQ0PJLzT8ERERu1tprnH3VsZNObrzsdyBsNU6Vb8T4V-520stdazOY3UgAfWx6hfRO78t70KtWU-WEX-A9B8-RuZywTGCQoTqwUO2lpbknZ__SKXyx2UWv16uYhr6nS6LY2IbZpmzzOJ"
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <div key={i} className="overflow-hidden bg-surface-container">
              <img alt={`Gallery ${i + 1}`} className="w-full" src={src} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
