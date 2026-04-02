export default function Footer() {
  const links = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
  ];

  const legal = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Patient Portal", href: "#" },
  ];

  return (
    <footer className="bg-surface-container-low w-full py-12 px-6 border-t border-outline-variant/30">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <div className="space-y-4">
          <a
            href="#"
            className="text-xl font-bold text-primary font-headline"
          >
            SmileCare Dental Clinic
          </a>
          <p className="font-body text-sm text-on-surface-variant opacity-90">
            Crafting healthy, radiant smiles with advanced clinical excellence
            and compassionate dental care in Chennai.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-100 opacity-70 transition-all">
              social_leaderboard
            </span>
            <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-100 opacity-70 transition-all">
              camera
            </span>
            <span className="material-symbols-outlined text-primary cursor-pointer hover:opacity-100 opacity-70 transition-all">
              mail
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <h5 className="text-primary font-semibold text-sm">Links</h5>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-on-surface-variant hover:text-primary underline transition-all font-body text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="space-y-3">
            <h5 className="text-primary font-semibold text-sm">Legal</h5>
            {legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-on-surface-variant hover:text-primary underline transition-all font-body text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="text-primary font-semibold text-sm">Newsletter</h5>
          <p className="text-xs text-on-surface-variant">
            Subscribe for dental health tips and offers.
          </p>
          <div className="flex">
            <input
              className="bg-white border border-outline-variant rounded-l-lg p-2 text-sm w-full outline-none"
              placeholder="Email address"
              type="email"
            />
            <button className="bg-primary text-on-primary px-4 rounded-r-lg text-sm hover:bg-primary-container transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-outline-variant/30 text-center">
        <p className="font-body text-sm text-on-surface-variant">
          &copy; {new Date().getFullYear()} SmileCare Dental Clinic Chennai. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
