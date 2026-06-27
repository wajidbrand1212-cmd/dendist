import { MapPin, Phone, MessageCircle, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
            Visit Our Clinic
          </h2>
          <p className="text-slate-600 text-lg">
            We are conveniently located in Gulistan-e-Johar. Walk in or call ahead to schedule your visit.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Contact Details */}
          <div className="flex flex-col justify-center space-y-8 bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100">
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-sky-500 flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">Clinic Address</h4>
                <p className="text-slate-600 leading-relaxed">
                  Shop No. 2, Faran Garden, Block 14,<br/>
                  Gulistan-e-Johar, Karachi, 75290,<br/>
                  Pakistan
                </p>
                <a 
                  href="https://maps.google.com/?q=Shop+No.+2,+Faran+Garden,+Block+14,+Gulistan-e-Johar,+Karachi,+75290,+Pakistan" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-sky-600 font-medium hover:text-sky-700"
                >
                  Get Directions &rarr;
                </a>
              </div>
            </div>

            <hr className="border-slate-200" />

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-sky-500 flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">Phone Number</h4>
                <p className="text-slate-600 mb-3">Call us directly to book an appointment.</p>
                <a href="tel:+923363805952" className="text-xl font-bold text-slate-900 hover:text-sky-600 transition-colors">
                  +92 336 3805952
                </a>
              </div>
            </div>

            <hr className="border-slate-200" />

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-[#25D366] flex-shrink-0">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">WhatsApp</h4>
                <p className="text-slate-600 mb-3">Message us on WhatsApp for quick replies.</p>
                <a 
                  href="https://wa.me/923363805952" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>

            <hr className="border-slate-200" />

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-sky-500 flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">Opening Hours</h4>
                <p className="text-slate-600">
                  <span className="font-medium text-slate-900">Monday - Sunday:</span> 3:30 PM onwards
                </p>
              </div>
            </div>

          </div>

          {/* Map Image/Placeholder */}
          <div className="h-full min-h-[400px] bg-slate-200 rounded-3xl overflow-hidden shadow-inner border border-slate-200 relative">
             <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14476.994506308696!2d67.11956121665421!3d24.91275267154238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb338e55e003185%3A0x6b44a49c0c1ea319!2sGulistan-e-Johar%20Block%2014%20Karachi!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Clinic Location"
              className="absolute inset-0 grayscale contrast-125 opacity-90"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
