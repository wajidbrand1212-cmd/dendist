import { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed w-full top-0 z-50 transition-all duration-300">
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden lg:flex bg-slate-900 text-slate-300 text-sm py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-400" />
              <span>Block 14, Gulistan-e-Johar, Karachi</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-sky-400" />
              <span>Opens at 3:30 PM</span>
            </div>
          </div>
          <div className="flex items-center gap-2 font-medium text-white">
            <Phone className="w-4 h-4 text-sky-400" />
            <a href="tel:+923363805952" className="hover:text-sky-400 transition-colors">
              +92 336 3805952
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-md' : 'shadow-sm border-b border-slate-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                H
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-none tracking-tight">House Of Dentists</h1>
                <p className="text-xs text-sky-600 font-medium mt-1">Dental Clinic in Karachi</p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    className="text-slate-600 hover:text-sky-500 font-medium text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <a 
                href="#appointment"
                className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-colors"
              >
                Book Appointment
              </a>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 shadow-lg absolute w-full">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-slate-600 hover:text-sky-500 font-medium px-2 py-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a 
                  href="tel:+923363805952"
                  className="flex items-center justify-center gap-2 bg-sky-50 text-sky-600 px-4 py-3 rounded-lg font-medium"
                >
                  <Phone className="w-4 h-4" />
                  +92 336 3805952
                </a>
                <a 
                  href="#appointment"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center bg-slate-900 text-white px-4 py-3 rounded-lg font-medium"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
