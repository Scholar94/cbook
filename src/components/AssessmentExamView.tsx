import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { CONTINUOUS_ASSESSMENT, FINAL_PRACTICAL_EXAM, GRADING_SCALE } from '../data/referencesData';

export const AssessmentExamView: React.FC = () => {
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Part Six · Assessment &amp; Examination System
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Grading Framework &amp; Final Practical Examination
        </h1>
        <p className="mt-2 text-[15.5px] text-slate-600 max-w-2xl">
          Balanced continuous assessment rewards steady weekly effort alongside practical mastery—never memorisation alone.
        </p>
      </div>

      {/* Continuous Assessment & Grading Scale */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-blue-700 text-white text-sm font-semibold">
            A. Continuous Assessment Weighting (100%)
          </div>
          <table className="w-full text-sm text-left">
            <tbody className="divide-y divide-slate-200">
              {CONTINUOUS_ASSESSMENT.map((c) => (
                <tr key={c.component}>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{c.component}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{c.notes}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-blue-800 tabular-nums align-top">
                    {c.weight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-3 bg-emerald-700 text-white text-sm font-semibold">
            B. Official Grading Scale
          </div>
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-4 py-2 font-semibold">Score Range</th>
                <th className="px-4 py-2 font-semibold">Grade</th>
                <th className="px-4 py-2 font-semibold">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {GRADING_SCALE.map((g) => (
                <tr key={g.grade}>
                  <td className="px-4 py-2.5 tabular-nums font-medium text-slate-800">{g.range}</td>
                  <td className="px-4 py-2.5 font-bold text-blue-900">{g.grade}</td>
                  <td className="px-4 py-2.5 text-slate-700">{g.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Final Comprehensive Practical Examination */}
      <section className="rounded-xl border border-slate-300 bg-white p-6 sm:p-8 print-break-before">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              {FINAL_PRACTICAL_EXAM.title}
            </h2>
            <div className="text-sm text-slate-600 mt-1">
              Time Allocation: <strong>{FINAL_PRACTICAL_EXAM.timeAllocation}</strong> · Total Marks:{' '}
              <strong className="tabular-nums">{FINAL_PRACTICAL_EXAM.totalMarks}</strong>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowAnswers((s) => !s)}
            className="no-print inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-sm font-medium cursor-pointer"
          >
            {showAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showAnswers ? 'Hide Examiner Scheme' : 'Show Examiner Scheme'}
          </button>
        </div>

        <div className="my-5 rounded-lg border border-amber-200 bg-amber-50/70 p-4">
          <div className="text-xs font-semibold text-amber-950 mb-1.5">Examination Instructions</div>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
            {FINAL_PRACTICAL_EXAM.instructions.map((ins, i) => <li key={i}>{ins}</li>)}
          </ul>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-blue-700 text-white">
                <th className="px-3.5 py-2.5 font-semibold">#</th>
                <th className="px-3.5 py-2.5 font-semibold">Practical Examination Task</th>
                <th className="px-3.5 py-2.5 font-semibold text-right">Marks</th>
                {(showAnswers) && <th className="px-3.5 py-2.5 font-semibold">Model Answer / Marking Note</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {FINAL_PRACTICAL_EXAM.tasks.map((t) => (
                <tr key={t.no} className={t.no % 2 === 0 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="px-3.5 py-2.5 font-semibold text-blue-800 tabular-nums align-top">{t.no}</td>
                  <td className="px-3.5 py-2.5 text-slate-800 align-top">{t.task}</td>
                  <td className="px-3.5 py-2.5 text-right font-semibold tabular-nums align-top">{t.marks}</td>
                  {(showAnswers) && (
                    <td className="px-3.5 py-2.5 text-emerald-900 bg-emerald-50/50 text-xs sm:text-sm align-top">
                      {t.model}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
