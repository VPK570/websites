export default function Contact() {
  const amenities = [
    { icon: "local_parking", label: "Free Parking" },
    { icon: "ac_unit", label: "Full AC" },
    { icon: "lock", label: "Safe Lockers" },
    { icon: "shopping_cart", label: "Supplement Store" },
  ];

  return (
    <section className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="space-y-12">
            <div>
              <h2 className="mb-6 font-headline text-5xl font-black uppercase tracking-tighter">
                Find Us In Chennai
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    location_on
                  </span>
                  <div>
                    <h4 className="font-headline text-lg font-bold uppercase">
                      Main Studio (Adyar)
                    </h4>
                    <p className="text-on-surface-variant">
                      12, 1st Cross St, Kasthuri Bai Nagar, Adyar, Chennai,
                      Tamil Nadu 600020
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    call
                  </span>
                  <div>
                    <h4 className="font-headline text-lg font-bold uppercase">
                      Phone
                    </h4>
                    <p className="text-on-surface-variant">+91 44 2441 5566</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    schedule
                  </span>
                  <div>
                    <h4 className="font-headline text-lg font-bold uppercase">
                      Working Hours
                    </h4>
                    <p className="text-on-surface-variant">
                      Mon - Sat: 5:00 AM - 11:00 PM
                      <br />
                      Sun: 7:00 AM - 1:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {amenities.map((amenity) => (
                <div
                  key={amenity.label}
                  className="flex flex-col items-center gap-2 rounded-none bg-surface-container-low p-4 text-center"
                >
                  <span className="material-symbols-outlined text-zinc-400">
                    {amenity.icon}
                  </span>
                  <span className="font-headline text-xs font-bold uppercase tracking-widest">
                    {amenity.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[500px] bg-surface-container-high">
            <div className="absolute inset-0 grayscale contrast-125 opacity-70">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5mPZ_VvDpcmLeL1daXthUPLRrWqqD2B0xeoEvqkXquoGBGtRU7Ck6sLNzxCuEeU1w6sFJC7zIPOV3a1mGdL-HA85ld9Mo4uebDRSvrsBvnl-NJKpLSEEof4V2s3x0wmQVYCC407WDwVNCq6lyPdUNk1OgSx4yPqlIQPgkiahjO87X6wTzqISg50VongKecz7u9oAD_CLO0ZH3jjklBsOmuo3sqOi_Ckji6sPi7cohcwE2GRj3sKuV54rLZf_zG0-AYhnUgWOtylEW"
                alt="Map placeholder"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <span
                className="material-symbols-outlined animate-bounce text-6xl text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                location_on
              </span>
              <div className="mt-2 border border-primary bg-zinc-950 px-4 py-2 font-headline text-sm font-black uppercase">
                IronPeak HQ
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
