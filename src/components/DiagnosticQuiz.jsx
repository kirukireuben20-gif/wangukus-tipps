import React, { useState } from 'react';

export default function DiagnosticQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);

  const questions = [
    "Are your birds gasping for air or sneezing?",
    "Is there blood in their droppings?",
    "Are they huddling together even when the heat is on?",
    "Is the mortality rate (deaths) increasing suddenly?"
  ];

  const handleAnswer = (val) => {
    const newAnswers = [...answers, val];
    if (step < questions.length - 1) {
      setAnswers(newAnswers);
      setStep(step + 1);
    } else {
      processResult(newAnswers);
    }
  };

  const processResult = (final) => {
    let diagnosis = "Your flock seems healthy, but keep monitoring daily!";
    if (final[1]) diagnosis = "🚨 HIGH RISK: Coccidiosis suspected due to bloody droppings. Contact vet for anti-coccidial drugs.";
    if (final[0] && final[3]) diagnosis = "🚨 EMERGENCY: Newcastle or CRD suspected. Isolate sick birds immediately and call a vet.";
    alert(diagnosis);
    setStep(0);
    setAnswers([]);
  };

  return (
    <div className="bg-red-950 text-white p-10 rounded-3xl border-2 border-red-500/50 my-10 text-center max-w-2xl mx-auto shadow-2xl">
      <h3 className="text-2xl font-black mb-4">🩺 Quick Health Diagnostic</h3>
      <p className="text-red-200 text-sm mb-8 italic">Answer these 4 questions to check your flock's health status.</p>
      
      <div className="min-h-[100px] flex items-center justify-center">
        <h4 className="text-xl font-bold mb-6">{questions[step]}</h4>
      </div>

      <div className="flex gap-4 justify-center">
        <button onClick={() => handleAnswer(true)} className="bg-red-600 hover:bg-red-500 px-10 py-3 rounded-xl font-bold transition-all">YES</button>
        <button onClick={() => handleAnswer(false)} className="bg-slate-700 hover:bg-slate-600 px-10 py-3 rounded-xl font-bold transition-all">NO</button>
      </div>
    </div>
  );
}