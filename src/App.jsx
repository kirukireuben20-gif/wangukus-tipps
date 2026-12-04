import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

import NetflixIntroSplash from './components/NetflixIntroSplash';
import NetflixFeaturedBanner from './components/NetflixFeaturedBanner';
import NetflixYouTubeHighlights from './components/NetflixYouTubeHighlights';
import LayerFeedingVideos from './components/LayerFeedingVideos';
import BreedDetailPage from './pages/BreedDetailPage';
import DiseaseLibrary from './pages/DiseaseLibrary';
import DiseaseDetailPage from './pages/DiseaseDetailPage';
import BreedsGuide from './components/BreedsGuide';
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
import ChickenMascot from './components/ChickenMascot';

import { TRANSLATIONS } from './data/translations';
import { CONFIG } from './data/config';

function HomePage({ lang }) {
  const t = TRANSLATIONS[lang];
  const navigate = useNavigate();

  const handleNavigate = useCallback((item) => {
    if (item.id === 'broiler' || item.id === 'kenbro' || item.id === 'sasso' || item.id === 'layer') {
      navigate(`/breed/${item.id}`);
    } else if (item.id === 'budget' || item.id === 'calculator') {
      navigate('/#calculator');
    } else if (item.id === 'health' || item.id === 'vax' || item.id === 'growth' || item.id === 'emergency') {
      navigate('/diseases');
    } else if (item.id === 'agrovet') {
      // Scroll to agrovet section
      document.getElementById('agrovet')?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.id === 'formulator') {
      // Scroll to feed formulator
      document.getElementById('formulator')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Default to breeds section
      navigate('/#breeds');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 animate-fade-in">
      {/* Market Ticker */}
      <MarketTicker currentLang={lang} />

      {/* Netflix Featured Banner */}
      <NetflixFeaturedBanner currentLang={lang} onNavigate={handleNavigate} />

      {/* Daily Management Suite */}
      <section id="daily" className="px-6 py-16 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl md:text-3xl font-black text-white">{t.dailyManager}</h2>
          <Link to="/diseases" className="bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-black px-5 py-3 rounded-full shadow-lg transition-all flex items-center gap-2">
            🚨 {t.emergencyDiseases}
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <DailyChecklist currentLang={lang} />
          <FarmLogger currentLang={lang} />
        </div>
      </section>

      {/* Video Masterclasses */}
      <NetflixYouTubeHighlights currentLang={lang} />

      {/* Feed Formulator */}
      <section id="formulator" className="px-6 py-8 max-w-6xl mx-auto">
        <FeedFormulator currentLang={lang} />
      </section>

      {/* Precision Tools */}
      <section className="bg-slate-900/50 py-16 px-6 my-12 border-y border-slate-800/50">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-full border border-emerald-800/50">
            {t.dataDriven}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">{t.precisionHeader}</h2>
          <p className="text-slate-400 mt-2 text-sm">{t.precisionText}</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
            <GrowthTracker currentLang={lang} />
            <DiagnosticQuiz currentLang={lang} />
          </div>
        </div>
      </section>

      {/* Breeds Showcase */}
      <section id="breeds" className="px-6 py-16 max-w-6xl mx-auto">
        <BreedsGuide currentLang={lang} />
      </section>

      <LayerFeedingVideos currentLang={lang} />
      <HealthSection currentLang={lang} />

      <section id="agrovet" className="px-6 py-8 max-w-6xl mx-auto">
        <AgrovetDirectory currentLang={lang} />
      </section>

      <CommunityFeed currentLang={lang} />

      <section id="calculator" className="px-6 pb-20 max-w-6xl mx-auto">
        <BudgetCalc currentLang={lang} />
      </section>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('EN');
  const [showIntro, setShowIntro] = useState(true);
  const [showMascot, setShowMascot] = useState(true);

  // Hide mascot on mobile
  const handleResize = () => {
    setShowMascot(window.innerWidth >= 768);
  };

  // Initialize
  React.useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Router>
      {/* Netflix Intro Splash */}
      {showIntro && (
        <NetflixIntroSplash onComplete={() => setShowIntro(false)} />
      )}

      <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
        {/* Custom Cursor */}
        <CustomCursor />

        {/* Navbar */}
        <Navbar currentLang={lang} setLanguage={setLang} />

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage lang={lang} />} />
            <Route path="/breed/:breedId" element={<BreedDetailPage currentLang={lang} />} />
            <Route path="/diseases" element={<DiseaseLibrary currentLang={lang} />} />
            <Route path="/disease/:diseaseId" element={<DiseaseDetailPage currentLang={lang} />} />
          </Routes>
        </main>

        {/* Floating Chicken Mascot (desktop only) */}
        {showMascot && !showIntro && (
          <ChickenMascot
            position="bottom-right"
            size="lg"
            animateOnHover={true}
            className="mb-8 mr-8"
          />
        )}

        {/* Footer */}
        <footer className="bg-slate-950/80 backdrop-blur-xl text-slate-400 py-12 px-6 border-t border-slate-800/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="text-white font-black tracking-widest uppercase mb-4">Wanguku's Tipps</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Kenya's #1 Digital Poultry Masterclass Platform. From backyard to commercial empire.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3">Quick Links</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#breeds" className="hover:text-emerald-400 transition-colors">Breed Masterclasses</a></li>
                  <li><a href="#calculator" className="hover:text-emerald-400 transition-colors">Budget Calculator</a></li>
                  <li><a href="/diseases" className="hover:text-emerald-400 transition-colors">Disease Library</a></li>
                  <li><a href="#agrovet" className="hover:text-emerald-400 transition-colors">Find Agrovets</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3">Tools</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#daily" className="hover:text-emerald-400 transition-colors">Daily Checklist</a></li>
                  <li><a href="#formulator" className="hover:text-emerald-400 transition-colors">Feed Formulator</a></li>
                  <li><a href="#growth" className="hover:text-emerald-400 transition-colors">Growth Tracker</a></li>
                  <li><a href="#health" className="hover:text-emerald-400 transition-colors">Diagnostic Quiz</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-3">Connect</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="https://wa.me/254700000000" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-2">💬 WhatsApp Support</a></li>
                  <li><a href="https://youtube.com/@wangukustipps" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors flex items-center gap-2">▶ YouTube Channel</a></li>
                  <li><a href="mailto:hello@wanguku.co.ke" className="hover:text-emerald-400 transition-colors flex items-center gap-2">✉️ Email Us</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
              <p>© {new Date().getFullYear()} Poultry Empire Kenya. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}