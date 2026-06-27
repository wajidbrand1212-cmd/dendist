import { Star } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Ahmed Ali",
      initial: "A",
      text: "Excellent service! The clinic is very clean and the staff is extremely professional. The doctor explained the treatment very well. Highly recommended in Johar.",
    },
    {
      name: "Sana Tariq",
      initial: "S",
      text: "I had a great experience for my root canal. It was painless and the doctor was very patient. The environment is comfortable and hygienic.",
    },
    {
      name: "Kamran Khan",
      initial: "K",
      text: "Best dental clinic in Karachi. I brought my kids for a checkup and the doctor was amazing with them. Very satisfied with their care.",
    }
  ];

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Stats Side */}
          <div className="lg:w-1/3 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
              Loved by our patients
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              We take pride in delivering exceptional dental care that leaves our patients smiling confidently.
            </p>
            
            <div className="inline-block bg-slate-50 p-8 rounded-2xl border border-slate-100">
              <div className="text-5xl font-bold text-slate-900 mb-2">5.0</div>
              <div className="flex items-center justify-center lg:justify-start gap-1 text-amber-400 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 font-medium">Based on 208 Google Reviews</p>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6 w-full">
            {reviews.map((review, index) => (
              <div key={index} className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 line-clamp-4">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-sky-100 text-sky-600 font-bold rounded-full flex items-center justify-center">
                    {review.initial}
                  </div>
                  <div className="font-semibold text-slate-900">
                    {review.name}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
