import { PhoneCall, MessageCircle, Calendar, MapPin, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Dental Clinic" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-sky-500/20 border border-sky-400/30 text-sky-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
          >
            <Star className="w-4 h-4 fill-sky-400 text-sky-400" />
            <span>Top Rated Dental Clinic in Karachi</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight"
          >
            Trusted Dental Care in <span className="text-sky-400">Gulistan-e-Johar</span>, Karachi
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl"
          >
            House Of Dentists provides professional, comfortable, and patient-friendly dental care for families. Experience modern dentistry with a gentle touch.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4"
          >
            <a href="tel:+923363805952" className="flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-6 py-3.5 rounded-full font-medium transition-colors shadow-lg shadow-sky-500/25">
              <PhoneCall className="w-5 h-5" />
              Call Now
            </a>
            <a href="https://wa.me/923363805952" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-full font-medium transition-colors shadow-lg shadow-[#25D366]/25">
              <MessageCircle className="w-5 h-5" />
              WhatsApp Appointment
            </a>
            <a href="#appointment" className="flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 px-6 py-3.5 rounded-full font-medium transition-colors">
              <Calendar className="w-5 h-5 text-sky-500" />
              Book Appointment
            </a>
            <a href="https://maps.google.com/?q=Shop+No.+2,+Faran+Garden,+Block+14,+Gulistan-e-Johar,+Karachi,+75290,+Pakistan" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border border-slate-600 hover:border-slate-400 hover:bg-slate-800 text-white px-6 py-3.5 rounded-full font-medium transition-all">
              <MapPin className="w-5 h-5 text-slate-300" />
              Get Directions
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://i.pravatar.cc/100?img=${i + 30}`} 
                  alt="Happy Patient" 
                  className="w-12 h-12 rounded-full border-2 border-slate-900 object-cover" 
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-amber-400 mb-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-300">
                <span className="font-bold text-white text-base">5.0</span> Rating with <span className="font-medium text-white">208</span> Reviews
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
