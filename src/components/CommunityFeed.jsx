import React from 'react';

const QUESTIONS = [
  {
    farmer: "John M. (Kitengela)",
    question: "My 3-week-old broilers are huddling under the jiko even when the temperature feels warm. What should I check?",
    answer: "Wanguku's Reply: Check for floor drafts coming under the door. Also test your thermometer—chicks huddle when they feel even a slight drop in radiant heat.",
    time: "2 hours ago"
  },
  {
    farmer: "Sarah W. (Nyeri)",
    question: "Can I feed my Kienyeji chickens kitchen vegetable scraps along with commercial growers mash?",
    answer: "Wanguku's Reply: Yes! Sukuma wiki, cabbages, and sweet potato vines are great. Just ensure they are fresh, chopped small, and free of mold.",
    time: "Yesterday"
  }
];

export default function CommunityFeed() {
  return (
    <section className="bg-slate-950 py-16 px-4 border-y border-slate-900">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800">
              💬 Farmer Q&A Wall
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white mt-2">Live Questions from Kenyan Coops</h2>
          </div>
          <a
            href="https://wa.me/254700000000?text=Jambo%20Wanguku,%20I%20have%20a%20question%20about%20my%20flock:"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-5 py-3 rounded-2xl shadow-lg transition-all hidden sm:inline-block"
          >
            Ask Your Question on WhatsApp →
          </a>
        </div>

        <div className="space-y-6">
          {QUESTIONS.map((q, idx) => (
            <div key={idx} className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-3">
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span className="font-bold text-slate-300">{q.farmer}</span>
                <span>{q.time}</span>
              </div>
              <p className="text-sm font-semibold text-white">"{q.question}"</p>
              <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-900/50 text-xs text-emerald-200">
                <strong>{q.answer}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}