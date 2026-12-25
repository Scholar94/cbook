import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';

interface ProjectRecord {
  completed: boolean;
  date: string;
  reflection: string;
}

const STORAGE_KEY = 'jcma_portfolio_records_v1';

export const PortfolioView: React.FC = () => {
  const [records, setRecords] = useState<Record<number, ProjectRecord>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [activeId, setActiveId] = useState<number>(1);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore storage errors
    }
  }, [records]);

  const completedCount = PORTFOLIO_PROJECTS.filter((p) => records[p.id]?.completed).length;
  const active = PORTFOLIO_PROJECTS.find((p) => p.id === activeId) || PORTFOLIO_PROJECTS[0];
  const rec = records[active.id] || { completed: false, date: '', reflection: '' };

  const updateRec = (patch: Partial<ProjectRecord>) => {
    setRecords((prev) => ({
      ...prev,
      [active.id]: { ...rec, ...patch },
    }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-semibold text-blue-700 mb-1">
            Part Five · Student Practical Project Portfolio
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
            14 Hands-On Practical Projects
          </h1>
          <p className="mt-2 text-[15px] text-slate-600 max-w-2xl">
            Every project turns classroom lessons into real work you can show your family and school. Track completion dates and student reflections directly inside your browser.
          </p>
        </div>
        <div className="text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap shrink-0">
          Completed: <span className="text-emerald-700">{completedCount} / {PORTFOLIO_PROJECTS.length}</span>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Project selector list */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
            Select a Project
          </div>
          <ul className="divide-y divide-slate-100 max-h-[620px] overflow-y-auto">
            {PORTFOLIO_PROJECTS.map((proj) => {
              const done = !!records[proj.id]?.completed;
              const isSelected = proj.id === activeId;
              return (
                <li key={proj.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(proj.id)}
                    className={`w-full text-left px-4 py-3 flex items-start gap-2.5 transition-colors cursor-pointer ${
                      isSelected ? 'bg-blue-50 text-blue-950' : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-semibold leading-snug">
                        <span className="tabular-nums mr-1">{proj.id}.</span>
                        {proj.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {proj.moduleRef} · {proj.level}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Project detail card */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <div className="text-xs font-semibold text-blue-700 mb-1">
                Project {active.id} of 14 · {active.moduleRef} · {active.level}
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900">{active.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => updateRec({ completed: !rec.completed })}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rec.completed
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {rec.completed ? 'Completed' : 'Mark Completed'}
            </button>
          </div>

          <div className="mt-5 space-y-5 text-[15px] text-slate-700">
            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 mb-1.5">Instructions</h3>
              <p className="leading-relaxed">{active.instructions}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <h4 className="text-xs font-semibold text-slate-900 mb-2">Project Objectives</h4>
                <ul className="list-disc pl-4 space-y-1 text-sm">
                  {active.objectives.map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                <h4 className="text-xs font-semibold text-slate-900 mb-2">Required Tools &amp; Materials</h4>
                <p className="text-sm"><strong>Tools:</strong> {active.tools.join(', ')}</p>
                <p className="text-sm mt-1"><strong>Materials:</strong> {active.materials.join(', ')}</p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 mb-2">Step-by-Step Practical Procedure</h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm leading-relaxed">
                {active.procedure.map((s, i) => <li key={i}>{s}</li>)}
              </ol>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
              <strong>Expected Output:</strong> {active.expectedOutput}
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-slate-900 mb-2">Assessment Criteria (20 Marks)</h3>
              <div className="rounded-lg border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-4 py-2 font-semibold">Criterion</th>
                      <th className="px-4 py-2 font-semibold text-right">Marks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {active.criteria.map((c, i) => (
                      <tr key={i}>
                        <td className="px-4 py-2 text-slate-700">{c.label}</td>
                        <td className="px-4 py-2 text-right font-semibold tabular-nums">{c.marks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-600 mt-2">
                <strong>Marking Guide:</strong> {active.markingGuide.join(' ')}
              </p>
            </div>

            {/* Interactive Student Portfolio Recording Log */}
            <div className="pt-5 border-t border-slate-200">
              <h3 className="font-display text-sm font-semibold text-blue-900 mb-3">
                Student Portfolio Record (Saved Automatically on This Device)
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Completion Date</label>
                  <input
                    type="date"
                    value={rec.date}
                    onChange={(e) => updateRec({ date: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">What I Learnt / Notes</label>
                  <input
                    type="text"
                    value={rec.reflection}
                    onChange={(e) => updateRec({ reflection: e.target.value })}
                    placeholder="Write one thing you are proud of from this project..."
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
