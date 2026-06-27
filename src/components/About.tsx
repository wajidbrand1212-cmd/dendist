import { CheckCircle2, HeartPulse, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const features = [
    "Experienced & Caring Dentists",
    "Modern Dental Equipment",
    "Strict Sterilization Protocols",
    "Family-Friendly Environment"
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200" 
                alt="Dentist treating a patient" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden sm:block">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-500">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Patient First</h3>
                  <p className="text-sm text-slate-500">Comfortable Care</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <div className="inline-block bg-sky-50 text-sky-600 font-semibold px-4 py-1.5 rounded-full text-sm mb-6">
              About Our Clinic
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              A commitment to your healthy, beautiful smile.
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              At <strong className="text-slate-900">House Of Dentists</strong>, we believe that everyone deserves a confident and healthy smile. Located in the heart of Gulistan-e-Johar, Karachi, our clinic is designed to provide you with the highest standard of dental care in a relaxing and comfortable environment.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-500 flex-shrink-0" />
                  <span className="font-medium text-slate-700">{feature}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-slate-900 font-semibold mb-1">
                  <Clock className="w-5 h-5 text-sky-500" />
                  Opening Hours
                </div>
                <p className="text-slate-600 text-sm">Everyday from 3:30 PM</p>
              </div>
              <div className="hidden sm:block w-px h-10 bg-slate-200"></div>
              <div>
                <div className="flex items-center gap-2 text-slate-900 font-semibold mb-1">
                  <MapPin className="w-5 h-5 text-sky-500" />
                  Location
                </div>
                <p className="text-slate-600 text-sm">Block 14, Gulistan-e-Johar</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
