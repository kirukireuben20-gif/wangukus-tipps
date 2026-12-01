import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import NetflixSplash from './components/NetflixSplash';
import NetflixHeroBanner from './components/NetflixHeroBanner';
import NetflixYouTubeHighlights from './components/NetflixYouTubeHighlights';
import LayerFeedingVideos from './components/LayerFeedingVideos';
import BreedDetailPage from './pages/BreedDetailPage';
import DiseaseLibrary from './pages/DiseaseLibrary';
import DiseaseDetailPage from './pages/DiseaseDetailPage';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HealthSection from './components/HealthSection';
import BudgetCalc from './components/BudgetCalc';
import SuccessStories from './components/SuccessStories';
import DailyChecklist from './components/DailyChecklist';
import GrowthTracker from './components/GrowthTracker';
import DiagnosticQuiz from './components/DiagnosticQuiz';
import AgrovetDirectory from './components/AgrovetDirectory';
import CommunityFeed from './components/CommunityFeed';
import FeedFormulator from './components/FeedFormulator';
import MarketTicker from './components/MarketTicker';
import FarmLogger from './components/FarmLogger';

import { TRANSLATIONS } from './data/translations';
import { CONFIG } from './data/config';

function HomePage({ lang }) {
  const t = TRANSLATIONS[lang];
  const breedsList = [
    { id: 'kenbro', name: 'Kenbro', subtitle: t.dualPurpose, img: '/images/breeds/kenbro.jpg' },
    { id: 'sasso', name: 'Sasso', subtitle: t.dualPurpose, img: '/images/breeds/sasso.jpg' },
    { id: 'broiler', name: 'Commercial Broiler', subtitle: t.meatOnly, img: '/images/breeds/broiler.jpg' },
    { id: 'layer', name: 'Commercial Layer', subtitle: t.eggOnly, img: '/images/breeds/layer.jpg' }
  ];

  return (
    <div className="animate-fade-in pb-12">
      <MarketTicker lang={lang} />
      <NetflixHeroBanner lang={lang} />
      <SuccessStories lang={lang} />

      <div className="max-w-6xl mx-auto px-4 py-8">
         <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase">{t.dailyManager}</h2>
            <Link to="/diseases" className="bg-red-600 hover:bg-red-700 text-white text-[10px] md:text-xs font-black px-4 py-2 rounded-full shadow-lg transition-all">
              🚨 {t.emergencyDiseases}
            </Link>
         </div>
         <DailyChecklist lang={lang} />
         <FarmLogger lang={lang} />
      </div>

      <NetflixYouTubeHighlights lang={lang} />

      <section className="bg-slate-900 py-16 px-4 my-12 text-white border-y border-slate-800">
        <div className="max-w-6xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">{t.dataDriven}</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2">{t.precisionHeader}</h2>
            <p className="text-slate-400 mt-2 text-sm">{t.precisionText}</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12 text-left">
                <GrowthTracker lang={lang} />
                <DiagnosticQuiz lang={lang} />
            </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 my-8">
        <FeedFormulator lang={lang} />
      </div>

      <section id="breeds" className="py-16 px-4 max-w-6xl mx-auto">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">{t.langSelect}</span>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mt-2">{t.empireHeader}</h2>
          <p className="text-slate-600 text-sm mt-1">{t.empireText}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {breedsList.map((breed) => (
            <Link key={breed.id} to={`/breed/${breed.id}`} className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-2xl transition-all group">
              <div className="relative w-full h-52 bg-slate-100 overflow-hidden">
                <img src={breed.img} alt={breed.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950">{breed.subtitle}</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-black text-slate-900">{breed.name}</h3>
                <p className="text-[10px] text-emerald-700 font-bold mt-2">▶ OPEN MASTERCLASS →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <LayerFeedingVideos lang={lang} />
      <HealthSection currentLang={lang} />
      <div className="max-w-6xl mx-auto px-4 my-12"><AgrovetDirectory lang={lang} /></div>
      <CommunityFeed lang={lang} />
      <div id="calculator" className="pb-20"><BudgetCalc currentLang={lang} /></div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('EN');
  const [showSplash, setShowSplash] = useState(true);

  return (
    <Router>
      {showSplash && <NetflixSplash onComplete={() => setShowSplash(false)} />}
      <div className="min-h-screen flex flex-col justify-between font-sans bg-white text-slate-900">
        <CustomCursor />
        <Navbar currentLang={lang} setLanguage={setLang} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage lang={lang} />} />
            <Route path="/breed/:breedId" element={<BreedDetailPage currentLang={lang} />} />
            <Route path="/diseases" element={<DiseaseLibrary lang={lang} />} />
            <Route path="/disease/:diseaseId" element={<DiseaseDetailPage lang={lang} />} />
          </Routes>
        </main>
        <footer className="bg-slate-950 text-slate-400 py-12 px-4 text-center border-t border-slate-800">
          <h3 className="text-white font-black tracking-widest uppercase mb-4">Wanguku's Tipps</h3>
          <p className="text-xs max-w-lg mx-auto">© {new Date().getFullYear()} Poultry Empire Kenya.</p>
        </footer>
      </div>
    </Router>
  );
}