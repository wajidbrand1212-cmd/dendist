import { Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                H
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">House Of Dentists</span>
            </a>
            <p className="text-slate-400 max-w-sm leading-relaxed mb-6">
              Providing professional, comfortable, and patient-friendly dental care for families in Gulistan-e-Johar, Karachi.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-sky-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-sky-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-sky-400 transition-colors">Dental Services</a></li>
              <li><a href="#reviews" className="hover:text-sky-400 transition-colors">Reviews</a></li>
              <li><a href="#appointment" className="hover:text-sky-400 transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <a href="tel:+923363805952" className="hover:text-white transition-colors">
                  +92 336 3805952
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Shop No. 2, Faran Garden, Block 14,<br/>
                  Gulistan-e-Johar, Karachi, 75290,<br/>
                  Pakistan
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          <p>&copy; 2026 House Of Dentists. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
