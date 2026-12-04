import React from 'react';
import { TRANSLATIONS } from '../data/translations';

export default function Navbar({ currentLang, setLanguage }) {
  const t = TRANSLATIONS[currentLang];

  return (
    <header className="sticky top-0 z-40 bg-amber-900 text-amber-50 shadow-md backdrop-blur-md bg-opacity-95">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐔</span>
          <span className="font-bold text-lg md:text-xl tracking-tight text-amber-400">
            Wanguku's Tipps
          </span>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center gap-1 bg-amber-950 p-1 rounded-lg border border-amber-800">
          <span className="text-xs px-2 text-amber-300 hidden sm:inline">{t.langSelect}:</span>
          {['EN', 'SW', 'SHENG'].map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                currentLang === lang
                  ? 'bg-amber-500 text-amber-950 shadow'
                  : 'text-amber-200 hover:text-white hover:bg-amber-800'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>
      
      {currentLang === 'SHENG' && (
        <div className="bg-amber-500 text-amber-950 text-center text-xs py-0.5 px-2 font-medium">
          {TRANSLATIONS.SHENG.shengNotice}
        </div>
      )}
    </header>
  );
}