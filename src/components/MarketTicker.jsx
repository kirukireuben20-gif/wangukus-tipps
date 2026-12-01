import React from 'react';

export default function MarketTicker() {
  return (
    <div className="bg-emerald-950 text-emerald-200 py-2.5 px-4 overflow-hidden border-b border-emerald-900 text-xs font-bold">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="bg-emerald-600 text-white px-2 py-0.5 rounded text-[10px] animate-pulse">LIVE MARKET</span>
          <span>🇰🇪 Kenya Wholesale Ticker:</span>
        </div>
        <div className="flex gap-8 overflow-x-auto no-scrollbar whitespace-nowrap text-emerald-300">
          <span>🥚 Nairobi Egg Tray: <strong className="text-white">KES 450</strong> (🟢 Stable)</span>
          <span>🐔 Live Broiler (1.5kg): <strong className="text-white">KES 500</strong></span>
          <span>🐓 Kienyeji Mature: <strong className="text-white">KES 1,100</strong></span>
          <span>🌽 50kg Maize Germ: <strong className="text-white">KES 2,800</strong></span>
        </div>
      </div>
    </div>
  );
}