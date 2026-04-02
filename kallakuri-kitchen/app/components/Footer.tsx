export default function Footer() {
  return (
    <footer className="bg-on-background w-full py-20 px-12 border-t border-outline-variant/15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        <div>
          <span className="font-serif text-5xl text-surface mb-8 block">Kallakuri Kitchen</span>
          <p className="font-sans text-sm tracking-wide text-outline-variant/60 italic mb-8">Good food. Good people. Good memories.</p>
          <div className="flex gap-6">
            <a className="text-outline-variant/60 hover:text-primary-container transition-colors" href="#">Instagram</a>
            <a className="text-outline-variant/60 hover:text-primary-container transition-colors" href="#">Facebook</a>
            <a className="text-outline-variant/60 hover:text-primary-container transition-colors" href="#">WhatsApp</a>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-primary-container text-xl mb-4">Navigation</h4>
          <a className="text-outline-variant/60 hover:text-surface transition-colors" href="#menu">Menu</a>
          <a className="text-outline-variant/60 hover:text-surface transition-colors" href="#about">About</a>
          <a className="text-outline-variant/60 hover:text-surface transition-colors" href="#reservations">Reservations</a>
          <a className="text-outline-variant/60 hover:text-surface transition-colors" href="#contact">Contact</a>
        </div>
        <div>
          <h4 className="font-serif text-primary-container text-xl mb-4">Newsletter</h4>
          <p className="text-outline-variant/60 text-sm mb-6">Join our culinary circle for exclusive seasonal menus and chef updates.</p>
          <div className="flex">
            <input className="bg-transparent border-0 border-b border-outline-variant/30 focus:border-primary-container focus:ring-0 text-surface w-full pb-2 px-0 placeholder:text-outline-variant/30" placeholder="Email Address" type="email" />
            <button className="border-b border-outline-variant/30 pb-2 ml-4">
              <span className="text-primary-container">→</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-outline-variant/5 text-center">
        <p className="text-outline-variant/40 text-xs uppercase tracking-[0.3em]">© 2024 Kallakuri Kitchen. Crafted with Soul.</p>
      </div>
    </footer>
  );
}
