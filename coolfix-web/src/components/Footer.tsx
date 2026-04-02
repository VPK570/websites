import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="text-2xl font-black text-white mb-6 font-heading">CoolFix Services</div>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Chennai&apos;s most trusted repair specialists. We bring 12 years of clinical precision to your home appliances.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors" href="#">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              </a>
              <a className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-primary transition-colors" href="#">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg mb-8 text-blue-500">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-400 hover:text-blue-400 transition-transform hover:translate-x-1 block text-sm">Emergency Repair</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-blue-400 transition-transform hover:translate-x-1 block text-sm">Annual Maintenance</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-blue-400 transition-transform hover:translate-x-1 block text-sm">Privacy Policy</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-blue-400 transition-transform hover:translate-x-1 block text-sm">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg mb-8 text-blue-500">Working Hours</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex justify-between"><span>Monday - Friday</span> <span>08:00 - 21:00</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span>09:00 - 20:00</span></li>
              <li className="flex justify-between text-white font-bold"><span>Sunday</span> <span>10:00 - 18:00</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-900 text-center text-slate-500 text-xs font-medium tracking-widest uppercase">
          &copy; 2026 CoolFix Services. The Clinical Mechanic.
        </div>
      </div>
    </footer>
  );
}
