import React, { useState } from 'react';
import { Star, Send, Sparkles, Eye } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export const FeedbacksPage: React.FC = () => {
  const { testimonials, addTestimonial } = useData();

  const [parentName, setParentName] = useState('');
  const [childNameAndGrade, setChildNameAndGrade] = useState('');
  const [locality, setLocality] = useState('');
  const [quote, setQuote] = useState('');
  const [rating, setRating] = useState(5);

  const [selectedSlip, setSelectedSlip] = useState<{ title: string; image: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !quote) return;

    addTestimonial({
      parentName,
      childNameAndGrade: childNameAndGrade || 'EuroKids Parent',
      locality: locality || 'Gwalior',
      quote,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      rating
    });

    setParentName('');
    setChildNameAndGrade('');
    setLocality('');
    setQuote('');
  };

  return (
    <div className="space-y-16 py-6 md:py-10">
      {/* HERO BANNER */}
      <section className="bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-300 rounded-3xl p-5 sm:p-8 md:p-12 text-slate-900 border-4 border-white shadow-xl">
        <div className="max-w-3xl space-y-4">
          <span className="bg-white/90 text-emerald-900 text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-emerald-200">
            Parent Community Wall
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            <span className="sr-only">EuroKids Preschool Gwalior Parent Reviews — </span>
            Loved & Trusted by Families Across Gwalior
          </h1>
          <p className="text-base text-slate-800 font-medium leading-relaxed">
            Read authentic feedback from parents in Thatipur, Gandhi Road, Balwant Nagar, and Morar whose children flourish at EuroKids.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS WALL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-[transform,box-shadow] duration-150"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-slate-400">{item.date}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-4">
                "{item.quote}"
              </p>

              {item.feedbackImage && (
                <button
                  type="button"
                  aria-label={`View verified parent feedback slip from ${item.parentName}`}
                  onClick={() => setSelectedSlip({ title: `${item.parentName} (${item.childNameAndGrade})`, image: item.feedbackImage! })}
                  className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold hover:bg-emerald-100 transition-colors duration-100 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-emerald-500" />
                  <span>Verified Form Slip</span>
                  <Eye className="w-3 h-3 ml-0.5" />
                </button>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-extrabold text-slate-900">{item.parentName}</h4>
              <p className="text-[11px] text-slate-500 font-medium">{item.childNameAndGrade}</p>
              <p className="text-[10px] text-amber-600 font-semibold">{item.locality}</p>
            </div>
          </div>
        ))}
      </div>

      {/* FEEDBACK SLIP LIGHTBOX MODAL */}
      {selectedSlip && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setSelectedSlip(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-4 sm:p-6 shadow-2xl relative space-y-4 max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-black text-slate-900">{selectedSlip.title}</h3>
                <p className="text-[11px] text-emerald-600 font-semibold">Verified Parent Feedback Slip</p>
              </div>
              <button
                type="button"
                aria-label="Close feedback slip preview"
                onClick={() => setSelectedSlip(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="overflow-auto rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center p-2">
              <img
                src={selectedSlip.image}
                alt={`EuroKids Preschool Gwalior parent feedback slip — ${selectedSlip.title}`}
                loading="lazy"
                decoding="async"
                className="max-h-[65vh] w-auto object-contain rounded-xl shadow-inner"
              />
            </div>
          </div>
        </div>
      )}

      {/* SUBMIT FEEDBACK FORM */}
      <section className="bg-amber-50 rounded-3xl p-6 md:p-10 border border-amber-200 max-w-3xl mx-auto shadow-lg">
        <div className="text-center space-y-2 mb-6">
          <span className="bg-white text-amber-900 text-xs font-extrabold px-3 py-1 rounded-full border border-amber-200 uppercase tracking-wider">
            Share Your Experience
          </span>
          <h2 className="text-2xl font-black text-slate-900">Are You a EuroKids Parent?</h2>
          <p className="text-xs text-slate-600">Leave your review below to guide new parents in Gwalior.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Neha Sharma"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none text-xs bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Child's Name & Grade</label>
              <input
                type="text"
                placeholder="e.g. Parent of Aarav (Nursery)"
                value={childNameAndGrade}
                onChange={(e) => setChildNameAndGrade(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none text-xs bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Locality (Gwalior)</label>
              <input
                type="text"
                placeholder="e.g. Thatipur, Gwalior"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none text-xs bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Rating (1 to 5 Stars)</label>
              <select
                value={rating}
                onChange={(e) => setRating(parseInt(e.target.value, 10))}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none text-xs bg-white font-bold text-amber-600"
              >
                <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
                <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
                <option value={3}>⭐⭐⭐ (3 Stars)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Your Feedback / Review *</label>
            <textarea
              required
              rows={4}
              placeholder="Tell us about how your child enjoys school, the teachers' care, campus safety, etc..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none text-xs bg-white resize-none"
            />
          </div>

          <button
            type="submit"
            aria-label="Submit parent review"
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition-colors duration-100 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Post Parent Review</span>
          </button>
        </form>
      </section>
    </div>
  );
};
