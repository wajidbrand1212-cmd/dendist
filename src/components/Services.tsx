import { 
  Stethoscope, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Syringe, 
  Smile, 
  Baby, 
  Palette,
  ArrowRight
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      name: 'Dental Checkup',
      description: 'Comprehensive oral examination to keep your teeth and gums healthy.',
      icon: Stethoscope,
    },
    {
      name: 'Teeth Cleaning',
      description: 'Professional scaling and polishing to remove plaque and tartar.',
      icon: Sparkles,
    },
    {
      name: 'Tooth Filling',
      description: 'Durable and natural-looking fillings to restore decayed teeth.',
      icon: ShieldCheck,
    },
    {
      name: 'Root Canal Treatment',
      description: 'Pain-free treatment to save an infected or damaged tooth.',
      icon: Activity,
    },
    {
      name: 'Tooth Extraction',
      description: 'Safe and comfortable removal of severely damaged or wisdom teeth.',
      icon: Syringe,
    },
    {
      name: 'Teeth Whitening',
      description: 'Advanced whitening treatments for a brighter, more confident smile.',
      icon: Smile,
    },
    {
      name: 'Braces Consultation',
      description: 'Expert orthodontic assessment to straighten misaligned teeth.',
      icon: Activity,
    },
    {
      name: 'Kids Dental Care',
      description: 'Gentle and friendly dental care specially designed for children.',
      icon: Baby,
    },
    {
      name: 'Cosmetic Dentistry',
      description: 'Aesthetic enhancements including veneers to perfect your smile.',
      icon: Palette,
    },
    {
      name: 'Dental Pain Treatment',
      description: 'Prompt diagnosis and relief for sudden toothaches or sensitivity.',
      icon: Activity,
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-sky-100 text-sky-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
            Our Expertise
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
            Comprehensive Dental Services
          </h2>
          <p className="text-slate-600 text-lg">
            We offer a wide range of high-quality dental treatments tailored to meet the needs of you and your family.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:border-sky-100 transition-all group flex flex-col h-full"
              >
                <div className="w-14 h-14 bg-sky-50 text-sky-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.name}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{service.description}</p>
                
                <a 
                  href="#appointment" 
                  className="inline-flex items-center gap-2 text-sky-600 font-semibold hover:text-sky-700 mt-auto"
                >
                  Book Appointment <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#appointment"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-medium transition-colors"
          >
            Schedule Your Visit Today
          </a>
        </div>
      </div>
    </section>
  );
}
