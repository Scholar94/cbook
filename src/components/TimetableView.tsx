import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { LESSON_STRUCTURE_60_MIN, TIMETABLE_42_WEEKS } from '../data/timetableData';

export const TimetableView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [phaseFilter, setPhaseFilter] = useState<'all' | 'foundations' | 'office' | 'digital' | 'coding'>('all');

  const filtered = useMemo(() => {
    return TIMETABLE_42_WEEKS.filter((w) => {
      const matchPhase =
        phaseFilter === 'all' ||
        (phaseFilter === 'foundations' && w.week <= 12) ||
        (phaseFilter === 'office' && w.week >= 13 && w.week <= 21) ||
        (phaseFilter === 'digital' && w.week >= 22 && w.week <= 29) ||
        (phaseFilter === 'coding' && w.week >= 30);

      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        w.module.toLowerCase().includes(q) ||
        w.topic.toLowerCase().includes(q) ||
        w.monday.toLowerCase().includes(q) ||
        w.wednesday.toLowerCase().includes(q) ||
        w.friday.toLowerCase().includes(q);

      return matchPhase && matchQuery;
    });
  }, [query, phaseFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <div className="mb-8">
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Part Four · Weekly Teaching &amp; Learning System
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Complete 42-Week Teaching Timetable
        </h1>
        <p className="mt-2.5 text-[15.5px] text-slate-600 max-w-2xl leading-relaxed">
          Three structured lessons every week (Monday, Wednesday, Friday) lasting 45–60 minutes—combining 30% theory explanation with 70% hands-on practical proficiency across all 20 modules.
        </p>
      </div>

      {/* 60-Minute Lesson Structure */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 mb-8 print-avoid-break">
        <h2 className="font-display text-base font-semibold text-slate-900 mb-3.5">
          Standard 60-Minute Lesson Rhythm
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {LESSON_STRUCTURE_60_MIN.map((p) => (
            <div key={p.phase} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-bold text-blue-700 tabular-nums">{p.minutes}</div>
              <div className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">{p.phase}</div>
              <div className="text-xs text-slate-600 mt-1 leading-snug">{p.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
          {[
            { id: 'all', label: 'All 42 Weeks' },
            { id: 'foundations', label: 'Weeks 1–12' },
            { id: 'office', label: 'Weeks 13–21' },
            { id: 'digital', label: 'Weeks 22–29' },
            { id: 'coding', label: 'Weeks 30–42' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPhaseFilter(tab.id as typeof phaseFilter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                phaseFilter === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topic or module..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Timetable Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[920px]">
            <thead>
              <tr className="bg-blue-700 text-white">
                <th className="px-3.5 py-3 font-semibold whitespace-nowrap">Week</th>
                <th className="px-3.5 py-3 font-semibold whitespace-nowrap">Module &amp; Topic</th>
                <th className="px-3.5 py-3 font-semibold">Monday (Explain/Demo)</th>
                <th className="px-3.5 py-3 font-semibold">Wednesday (Guided Lab)</th>
                <th className="px-3.5 py-3 font-semibold">Friday (Independent/Quiz)</th>
                <th className="px-3.5 py-3 font-semibold">Assignment</th>
                <th className="px-3.5 py-3 font-semibold">Expected Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((row) => (
                <tr key={row.week} className={row.week % 2 === 0 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="px-3.5 py-3 font-semibold text-blue-800 whitespace-nowrap tabular-nums">
                    Wk {row.week}
                  </td>
                  <td className="px-3.5 py-3 align-top">
                    <div className="font-semibold text-slate-900">{row.module}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{row.topic}</div>
                  </td>
                  <td className="px-3.5 py-3 text-slate-700 align-top">{row.monday}</td>
                  <td className="px-3.5 py-3 text-slate-700 align-top">{row.wednesday}</td>
                  <td className="px-3.5 py-3 text-slate-700 align-top">{row.friday}</td>
                  <td className="px-3.5 py-3 text-slate-700 align-top">{row.assignment}</td>
                  <td className="px-3.5 py-3 text-emerald-800 font-medium align-top">{row.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-slate-500">
            No weeks match your search filter. Try clearing the search box.
          </div>
        )}
      </div>
    </div>
  );
};
