import React, { useState } from 'react';
import { Calendar, User, Phone, CheckCircle } from 'lucide-react';

export default function Appointment() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking success
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      // Optional: reset form
    }, 4000);
  };

  return (
    <section id="appointment" className="py-20 lg:py-28 bg-sky-50 relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-200/50 rounded-full blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid md:grid-cols-5 h-full">
            
            {/* Context area */}
            <div className="md:col-span-2 bg-slate-900 p-10 text-white flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">Book Your Visit</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Schedule your appointment with House Of Dentists. We will confirm your visit shortly.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-sky-500/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Prefer to call?</p>
                    <a href="tel:+923363805952" className="font-semibold text-white hover:text-sky-400">+92 336 3805952</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Form area */}
            <div className="md:col-span-3 p-10">
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 mb-2">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">Request Sent!</h4>
                  <p className="text-slate-600">
                    Thank you. We will contact you shortly to confirm your appointment time.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="text" id="name" required className="pl-10 block w-full rounded-xl border-slate-200 bg-slate-50 border py-3 px-4 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" placeholder="John Doe" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="tel" id="phone" required className="pl-10 block w-full rounded-xl border-slate-200 bg-slate-50 border py-3 px-4 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" placeholder="+92 3XX XXXXXXX" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">Service Required</label>
                    <select id="service" className="block w-full rounded-xl border-slate-200 bg-slate-50 border py-3 px-4 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all">
                      <option>Dental Checkup</option>
                      <option>Teeth Cleaning</option>
                      <option>Tooth Filling</option>
                      <option>Root Canal Treatment</option>
                      <option>Tooth Extraction</option>
                      <option>Cosmetic Dentistry</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <button type="submit" className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-sky-500 hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors">
                      Submit Request
                    </button>
                    <p className="text-center text-xs text-slate-500 mt-4">
                      By submitting, you agree to receive a confirmation call from our clinic.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
