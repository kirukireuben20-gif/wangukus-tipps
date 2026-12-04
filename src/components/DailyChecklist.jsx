import React, { useState } from 'react';

const DAILY_TASKS = {
  1: { title: "Arrival Day", task: "Give Glucose/Anti-stress in water. Ensure brooder is 35°C before they arrive.", caution: "Watch for huddling!" },
  2: { title: "Feeding Start", task: "Start Chick Mash. Dip beaks in water if some aren't drinking.", caution: "Clean water every 8 hours." },
  3: { title: "Activity Check", task: "Check for 'Pasty Butt'. Clean with warm damp cloth if found.", caution: "Keep litter bone-dry." },
  7: { title: "Vaccination 1", task: "Newcastle Vaccine (1st Dose) + IB. Eye drop or drinking water.", caution: "Do not use chlorinated water for vax!" },
  14: { title: "Vaccination 2", task: "Gumboro (IBD) 1st Dose. Keep them thirsty for 2 hours before giving.", caution: "Check for drooping wings." },
  21: { title: "Heat Reduction", task: "Newcastle Booster. You can start reducing heat if weather is warm.", caution: "Monitor night temperatures." }
};

export default function DailyChecklist() {
  const [arrivalDate, setArrivalDate] = useState('');
  const [dayNumber, setDayNumber] = useState(null);

  const calculateDay = (e) => {
    const selectedDate = new Date(e.target.value);
    const today = new Date();
    const diffTime = Math.abs(today - selectedDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setArrivalDate(e.target.value);
    setDayNumber(diffDays <= 30 ? diffDays : "over30");
  };

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border-4 border-emerald-500 my-10">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900">📅 Interactive Brooding Manager</h2>
        <p className="text-slate-600 text-sm">When did your chicks arrive?</p>
        <input 
          type="date" 
          onChange={calculateDay}
          className="mt-4 p-3 rounded-xl border-2 border-emerald-500 font-bold text-slate-900"
        />
      </div>

      {dayNumber && dayNumber !== "over30" && (
        <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-200 animate-bounce-short">
          <div className="flex items-center justify-between mb-4">
            <span className="text-4xl font-black text-emerald-600">Day {dayNumber}</span>
            <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase">Live Instruction</span>
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 mb-2">
            {DAILY_TASKS[dayNumber]?.title || "Standard Maintenance Day"}
          </h3>
          <p className="text-slate-700 font-medium mb-4">
            {DAILY_TASKS[dayNumber]?.task || "Ensure feeders are full, water is clean, and wood shavings are dry. Monitor chick behavior."}
          </p>
          <div className="bg-amber-100 p-3 rounded-lg border-l-4 border-amber-500 text-xs text-amber-900 italic">
            <strong>⚠️ Caution:</strong> {DAILY_TASKS[dayNumber]?.caution || "Always wash hands before entering the brooder."}
          </div>
        </div>
      )}

      {dayNumber === "over30" && (
        <p className="text-center text-slate-500 italic">Your birds are out of the brooding stage! Switch to the Growth Tracker below.</p>
      )}
    </section>
  );
}