import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';

const QUESTIONS = [
  {
    id: 1,
    farmer: "John M. (Kitengela)",
    avatar: "JM",
    question: "My 3-week-old broilers are huddling under the jiko even when the temperature feels warm. What should I check?",
    answer: "Wanguku's Reply: Check for floor drafts coming under the door. Also test your thermometer—chicks huddle when they feel even a slight drop in radiant heat. Ensure the jiko isn't creating hot spots.",
    tags: ["Brooding", "Temperature"],
    time: "2 hours ago",
    likes: 12,
    replies: 3
  },
  {
    id: 2,
    farmer: "Sarah W. (Nyeri)",
    avatar: "SW",
    question: "Can I feed my Kienyeji chickens kitchen vegetable scraps along with commercial growers mash?",
    answer: "Wanguku's Reply: Yes! Sukuma wiki, cabbages, and sweet potato vines are great. Just ensure they are fresh, chopped small, and free of mold. Limit to 20% of diet.",
    tags: ["Kienyeji", "Feeding"],
    time: "Yesterday",
    likes: 24,
    replies: 5
  },
  {
    id: 3,
    farmer: "Peter K. (Eldoret)",
    avatar: "PK",
    question: "What's the best vaccination schedule for layers in high-altitude areas? My vet says Week 6 Fowl Pox is too early.",
    answer: "Wanguku's Reply: At high altitudes (>2000m), disease pressure is lower. You can delay Fowl Pox to Week 8-10. But Newcastle & Gumboro stay on schedule. Consult your local vet for exact timing.",
    tags: ["Layers", "Vaccination", "High Altitude"],
    time: "2 days ago",
    likes: 18,
    replies: 4
  },
  {
    id: 4,
    farmer: "Grace A. (Kisumu)",
    avatar: "GA",
    question: "Lost 15 broilers in 2 days. Green diarrhea, twisted necks. Vet confirmed Newcastle. How to save the rest?",
    answer: "Wanguku's Reply: 🚨 EMERGENCY: Isolate sick birds NOW. Burn dead birds. Disinfect with Virkon S. Give survivors: Lasota booster (eye drop), multivitamins + electrolytes, antibiotics for secondary infection. Tighten biosecurity!",
    tags: ["Emergency", "Newcastle", "Broilers"],
    time: "3 days ago",
    likes: 31,
    replies: 8
  },
  {
    id: 5,
    farmer: "David O. (Machakos)",
    avatar: "DO",
    question: "Sasso vs Kenbro for hot climate (Machakos)? Which gives better ROI for meat?",
    answer: "Wanguku's Reply: SASSO wins for Machakos heat. Better heat tolerance, faster growth (3-4 months), tender meat. Kenbro is great but prefers cooler temps. For pure meat ROI in Ukambani: Sasso > Kenbro.",
    tags: ["Breeds", "Sasso", "Kenbro", "ROI"],
    time: "4 days ago",
    likes: 15,
    replies: 2
  }
];

export default function CommunityFeed({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [newQuestion, setNewQuestion] = useState('');
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="py-16 bg-slate-950 farm-bg-pattern border-y border-slate-900">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800">
              💬 Farmer Q&A Wall
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white mt-3">Live Questions from Kenyan Coops</h2>
            <p className="text-slate-400 mt-1 text-sm">Real farmers. Real problems. Expert answers.</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-5 py-3 rounded-2xl shadow-lg transition-all flex items-center gap-2"
          >
            <span>➕</span> Ask Question
          </button>
        </div>

        {/* Ask Question Form */}
        {showForm && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newQuestion.trim()) {
                alert('Question submitted! Wanguku will review and respond via email.');
                setNewQuestion('');
                setShowForm(false);
              }
            }}
            className="bg-slate-900 p-6 rounded-3xl border border-slate-800 mb-8 animate-fade-in"
          >
            <h4 className="font-bold text-white mb-4">Ask Wanguku</h4>
            <textarea
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              rows={3}
              placeholder="Describe your flock issue: breed, age, symptoms, what you've tried..."
              className="w-full bg-slate-800 border border-slate-700 text-white p-4 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none"
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => { setShowForm(false); setNewQuestion(''); }}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-xl transition-colors shadow"
              >
                Submit to Wanguku →
              </button>
            </div>
          </form>
        )}

        <div className="space-y-5">
          {QUESTIONS.map((q) => (
            <article
              key={q.id}
              className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4 hover:border-emerald-900/50 transition-all animate-fade-in-up"
            >
              <header className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-amber-500 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                  {q.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-bold text-slate-200 truncate">{q.farmer}</span>
                    <span className="text-xs text-slate-500 whitespace-nowrap">{q.time}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {q.tags.map((tag) => (
                      <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-slate-500 text-xs">
                  <button className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
                    <span>👍</span> {q.likes}
                  </button>
                  <button className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
                    <span>💬</span> {q.replies}
                  </button>
                </div>
              </header>

              <blockquote className="text-white text-sm md:text-base leading-relaxed border-l-4 border-emerald-500/50 pl-4 italic">
                "{q.question}"
              </blockquote>

              <div className="bg-emerald-950/30 p-4 rounded-2xl border border-emerald-900/50">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-emerald-400">WANGUKU'S REPLY</span>
                  <span className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-[10px] font-black">🐔</span>
                </div>
                <p className="text-emerald-200 text-sm leading-relaxed">{q.answer}</p>
              </div>

              <footer className="flex items-center justify-between pt-2 border-t border-slate-800">
                <a
                  href={`mailto:hello@wanguku.co.ke?subject=Follow-up question&body=Jambo Wanguku, I have a similar issue: ${encodeURIComponent(q.question)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  <span>✉️</span> Ask Follow-up
                </a>
                <button className="text-xs font-bold text-slate-500 hover:text-white transition-colors flex items-center gap-1">
                  <span>🔗</span> Share
                </button>
              </footer>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a
            href="mailto:hello@wanguku.co.ke?subject=Flock Question&body=Jambo Wanguku, I have a question about my flock:"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-4 rounded-2xl shadow-lg transition-all text-sm"
          >
            <span>✉️</span> Ask Your Question by Email →
          </a>
          <p className="text-slate-500 text-xs mt-3">Or join our farmer community for daily tips!</p>
        </div>
      </div>
    </section>
  );
}