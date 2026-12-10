import React, { useState, useEffect, useMemo } from 'react';
import { TRANSLATIONS } from '../data/translations';

const STORAGE_KEY = 'wanguku_farm_log';

export default function FarmLogger({ currentLang = 'EN' }) {
  const t = TRANSLATIONS[currentLang];
  const [logs, setLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [newLog, setNewLog] = useState({
    date: new Date().toISOString().split('T')[0],
    eggs: 0,
    mortality: 0,
    feedBags: 0,
    notes: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  }, [logs]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId !== null) {
      setLogs(prev => prev.map(log => log.id === editingId ? { ...newLog, id: editingId } : log));
      setEditingId(null);
    } else {
      setLogs(prev => [{ ...newLog, id: Date.now() }, ...prev]);
    }
    setNewLog({
      date: new Date().toISOString().split('T')[0],
      eggs: 0,
      mortality: 0,
      feedBags: 0,
      notes: ''
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this record?')) {
      setLogs(prev => prev.filter(log => log.id !== id));
    }
  };

  const handleEdit = (log) => {
    setNewLog(log);
    setEditingId(log.id);
  };

  const handleExport = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayLogs = logs.filter(l => l.date === today);
    const totalEggs = todayLogs.reduce((sum, l) => sum + Number(l.eggs || 0), 0);
    const totalMortality = todayLogs.reduce((sum, l) => sum + Number(l.mortality || 0), 0);
    const totalFeed = todayLogs.reduce((sum, l) => sum + Number(l.feedBags || 0), 0);

    const text = encodeURIComponent(
      `📊 *Wanguku's Tipps - Daily Farm Report*\n` +
      `📅 Date: ${today}\n\n` +
      `🥚 Eggs Collected: ${totalEggs}\n` +
      `💀 Mortality: ${totalMortality}\n` +
      `🌽 Feed Used: ${totalFeed} bags\n\n` +
      `📈 *This Cycle Summary:*\n` +
      `• Total Entries: ${logs.length}\n` +
      `• Total Eggs: ${logs.reduce((s, l) => s + Number(l.eggs || 0), 0)}\n` +
      `• Total Losses: ${logs.reduce((s, l) => s + Number(l.mortality || 0), 0)}\n` +
      `• Total Feed: ${logs.reduce((s, l) => s + Number(l.feedBags || 0), 0)} bags\n\n` +
      `Generated via Wanguku's Tipps App`
    );
    window.open(`mailto:hello@wanguku.co.ke?subject=Farm Report&body=${text}`, '_blank');
  };

  const handleExportCSV = () => {
    const headers = ['Date', 'Eggs', 'Mortality', 'Feed Bags', 'Notes'];
    const rows = logs.map(l => [
      l.date,
      l.eggs,
      l.mortality,
      l.feedBags,
      `"${(l.notes || '').replace(/"/g, '""')}"`
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wanguku-farm-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sortedLogs = useMemo(() => [...logs].sort((a, b) => b.date.localeCompare(a.date)), [logs]);
  const todayLogs = logs.filter(l => l.date === new Date().toISOString().split('T')[0]);

  const todayStats = useMemo(() => ({
    eggs: todayLogs.reduce((s, l) => s + Number(l.eggs || 0), 0),
    mortality: todayLogs.reduce((s, l) => s + Number(l.mortality || 0), 0),
    feed: todayLogs.reduce((s, l) => s + Number(l.feedBags || 0), 0)
  }), [todayLogs]);

  const totalStats = useMemo(() => ({
    eggs: logs.reduce((s, l) => s + Number(l.eggs || 0), 0),
    mortality: logs.reduce((s, l) => s + Number(l.mortality || 0), 0),
    feed: logs.reduce((s, l) => s + Number(l.feedBags || 0), 0)
  }), [logs]);

  return (
    <div className="bg-white rounded-3xl border border-emerald-200 shadow-sm overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-6 md:p-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📋</span>
            <h3 className="text-2xl md:text-3xl font-black">Digital Coop Notebook</h3>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExportCSV}
              className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors"
            >
              📊 Export CSV
            </button>
            <button
              onClick={handleExport}
              className="bg-amber-500 hover:bg-amber-400 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors shadow-lg"
            >
              📊 Export Report
            </button>
          </div>
        </div>
        <p className="text-emerald-100 text-sm">Track daily eggs, mortality & feed. Auto-saved locally. Works offline.</p>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* Today's Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-2xl">🥚</div>
              <div>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">Eggs Today</p>
                <p className="text-3xl font-black text-emerald-900">{todayStats.eggs}</p>
              </div>
            </div>
          </div>
          <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">💀</div>
              <div>
                <p className="text-xs font-bold text-red-700 uppercase tracking-wide">Mortality Today</p>
                <p className="text-3xl font-black text-red-900">{todayStats.mortality}</p>
              </div>
            </div>
          </div>
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl">🌽</div>
              <div>
                <p className="text-xs font-bold text-amber-700 uppercase tracking-wide">Feed Today</p>
                <p className="text-3xl font-black text-amber-900">{todayStats.feed} bags</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Form */}
        <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
          <h4 className="font-bold text-slate-900 flex items-center gap-2">
            {editingId ? '✏️ Edit Record' : '➕ Add Today\'s Record'}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                value={newLog.date}
                onChange={(e) => setNewLog({ ...newLog, date: e.target.value })}
                max={new Date().toISOString().split('T')[0]}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">🥚 Eggs</label>
              <input
                type="number"
                min="0"
                value={newLog.eggs}
                onChange={(e) => setNewLog({ ...newLog, eggs: parseInt(e.target.value) || 0 })}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">💀 Mortality</label>
              <input
                type="number"
                min="0"
                value={newLog.mortality}
                onChange={(e) => setNewLog({ ...newLog, mortality: parseInt(e.target.value) || 0 })}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">🌽 Feed (bags)</label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={newLog.feedBags}
                onChange={(e) => setNewLog({ ...newLog, feedBags: parseFloat(e.target.value) || 0 })}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <div className="lg:col-span-5">
              <label className="block text-xs font-bold text-slate-700 mb-1">📝 Notes</label>
              <input
                type="text"
                value={newLog.notes}
                onChange={(e) => setNewLog({ ...newLog, notes: e.target.value })}
                placeholder="e.g., Vaccinated today, changed litter, new batch arrived..."
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className={`flex-1 ${editingId ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white font-bold py-3 px-6 rounded-xl transition-colors shadow`}
            >
              {editingId ? 'Update Record' : 'Save Record'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={() => { setEditingId(null); setNewLog({ date: new Date().toISOString().split('T')[0], eggs: 0, mortality: 0, feedBags: 0, notes: '' }); }}
                className="px-6 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* History */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              📜 History ({logs.length} records)
            </h4>
            {logs.length > 0 && (
              <span className="text-xs text-slate-500">
                Total: {totalStats.eggs} eggs | {totalStats.mortality} losses | {totalStats.feed} bags feed
              </span>
            )}
          </div>

          {logs.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <span className="text-4xl mb-3 block">📓</span>
              <p className="text-slate-500">No records yet. Add your first entry above!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500 uppercase tracking-wider bg-slate-50">
                    <th className="p-3">Date</th>
                    <th className="p-3 text-center">🥚 Eggs</th>
                    <th className="p-3 text-center">💀 Mortality</th>
                    <th className="p-3 text-center">🌽 Feed</th>
                    <th className="p-3">Notes</th>
                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sortedLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50">
                      <td className="p-3 font-medium text-slate-700 whitespace-nowrap">
                        {new Date(log.date).toLocaleDateString('en-KE', { weekday: 'short', day: 'numeric', month: 'short' })}
                      </td>
                      <td className="p-3 text-center text-2xl font-black text-emerald-700">{log.eggs}</td>
                      <td className="p-3 text-center text-2xl font-black text-red-600">{log.mortality}</td>
                      <td className="p-3 text-center text-xl font-bold text-amber-700">{log.feedBags}</td>
                      <td className="p-3 text-slate-600 max-w-xs truncate">{log.notes || '<span className="text-slate-300 italic">—</span>'}</td>
                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEdit(log)}
                            className="p-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition-colors"
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => handleDelete(log.id)}
                            className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Weekly Summary Chart */}
        {logs.length > 0 && (
          <details className="group">
            <summary className="cursor-pointer flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <span className="font-bold text-slate-700">📈 Weekly Trend (Last 7 Days)</span>
              <span className="text-emerald-600 group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="p-4 space-y-4">
              {['eggs', 'mortality', 'feedBags'].map((field) => {
                const label = field === 'eggs' ? '🥚 Eggs' : field === 'mortality' ? '💀 Mortality' : '🌽 Feed (bags)';
                const color = field === 'eggs' ? 'emerald' : field === 'mortality' ? 'red' : 'amber';
                const last7 = Array.from({ length: 7 }, (_, i) => {
                  const d = new Date();
                  d.setDate(d.getDate() - i);
                  const dateStr = d.toISOString().split('T')[0];
                  const dayLogs = logs.filter(l => l.date === dateStr);
                  return dayLogs.reduce((s, l) => s + Number(l[field] || 0), 0);
                }).reverse();
                const maxVal = Math.max(...last7, 1);
                return (
                  <div key={field} className="bg-white border border-slate-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-slate-900">{label}</span>
                      <span className="text-xs text-slate-500">Total: {last7.reduce((a, b) => a + b, 0)}</span>
                    </div>
                    <div className="flex items-end gap-2 h-32">
                      {last7.map((val, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center">
                          <div
                            className={`w-full rounded-t transition-all ${color}-500`}
                            style={{ height: `${(val / maxVal) * 100}%`, minHeight: val > 0 ? '4px' : '0' }}
                          />
                          <span className="text-[10px] text-slate-500 mt-1">
                            {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(Date.now() - (6-i)*86400000).getDay()]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </details>
        )}
      </div>
    </div>
  );
}