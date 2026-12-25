import React, { useState } from 'react';
import { Award, Printer } from 'lucide-react';
import {
  CERTIFICATE_LEVELS,
  CLASSROOM_CHALLENGES,
  FINAL_COMPETENCIES,
  TEACHING_STRATEGIES,
} from '../data/referencesData';

export const CertificatesView: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [studentName, setStudentName] = useState('John Okafor');
  const [institution, setInstitution] = useState('Junior Computer Mastery Academy');
  const [instructor, setInstructor] = useState('Mr / Mrs [Instructor Name]');
  const [dateStr, setDateStr] = useState(new Date().toISOString().slice(0, 10));
  const [certNo, setCertNo] = useState('JCMA-2026-001');

  const activeCert = CERTIFICATE_LEVELS.find((c) => c.level === selectedLevel) || CERTIFICATE_LEVELS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-12">
      {/* Header */}
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Parts Eight, Nine &amp; Ten · Teaching Strategies, Certificates &amp; Competencies
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Certification Framework &amp; Educator Guide
        </h1>
        <p className="mt-2 text-[15.5px] text-slate-600 max-w-2xl leading-relaxed">
          Four editable, printable internal training certificates celebrating progressive milestones—plus classroom teaching strategies and the 15-point final competency evaluation table.
        </p>
      </div>

      {/* Editable Certificate Studio */}
      <section className="space-y-6">
        <div className="no-print rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {CERTIFICATE_LEVELS.map((c) => (
                <button
                  key={c.level}
                  type="button"
                  onClick={() => setSelectedLevel(c.level)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedLevel === c.level ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Level {c.level}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4" />
              Print Certificate
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Student&apos;s Name</label>
              <input value={studentName} onChange={(e) => setStudentName(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Training Institution</label>
              <input value={institution} onChange={(e) => setInstitution(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Instructor&apos;s Name</label>
              <input value={instructor} onChange={(e) => setInstructor(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Date Issued</label>
              <input type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Certificate Number</label>
              <input value={certNo} onChange={(e) => setCertNo(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 font-mono" />
            </div>
          </div>
        </div>

        {/* Rendered Certificate */}
        <div className={`rounded-2xl border-4 ${activeCert.colour} p-8 sm:p-12 text-center shadow-sm print-avoid-break`}>
          <div className="max-w-2xl mx-auto">
            <Award className={`w-12 h-12 mx-auto mb-3 ${activeCert.accent}`} />
            <div className="text-xs font-semibold tracking-widest uppercase text-slate-600">
              {institution || 'Junior Computer Mastery Academy'}
            </div>
            <h2 className={`font-display text-2xl sm:text-3xl font-bold mt-2 ${activeCert.accent}`}>
              {activeCert.title}
            </h2>
            <p className="text-sm text-slate-600 mt-4">This internal achievement certificate is proudly awarded to</p>
            <div className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2 pb-2 border-b-2 border-slate-300">
              {studentName || '[Student Name]'}
            </div>
            <p className="text-sm text-slate-700 mt-4">
              for demonstrating practical competence in:
            </p>
            <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-sm font-medium text-slate-800">
              {activeCert.competencies.map((comp, i) => (
                <li key={i}>• {comp}</li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-6 border-t border-slate-300 text-xs sm:text-sm text-slate-700">
              <div>
                <div className="font-semibold text-slate-900">{dateStr || '[Date]'}</div>
                <div className="text-xs text-slate-500 mt-0.5">Date Awarded</div>
              </div>
              <div>
                <div className="font-semibold text-slate-900">{instructor || '[Instructor]'}</div>
                <div className="text-xs text-slate-500 mt-0.5">Instructor / Signature</div>
              </div>
              <div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums">{certNo}</div>
                <div className="text-xs text-slate-500 mt-0.5">Certificate No.</div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-6 italic">
              Notice: This is an internal training centre/school achievement certificate awarded for course completion, not an external professional qualification.
            </p>
          </div>
        </div>
      </section>

      {/* Teaching Strategies */}
      <section className="space-y-5 print-break-before">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Teaching Strategies for Ten-Year-Old Learners
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Make every class lively and motivating while keeping clear academic standards. For learners who progress quickly, assign Challenge Yourself extensions; for learners who need extra time, pair them patiently with guided checklists and extra Wednesday practice.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {TEACHING_STRATEGIES.map((s) => (
            <div key={s.title} className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-display text-sm font-semibold text-blue-900">{s.title}</h3>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
          <h3 className="font-display text-sm font-semibold text-amber-950 mb-2">
            Fun Classroom Challenge Ideas
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800">
            {CLASSROOM_CHALLENGES.map((ch, i) => <li key={i}>{ch}</li>)}
          </ul>
        </div>
      </section>

      {/* Final Expected Competencies */}
      <section className="space-y-4 print-avoid-break">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Final Expected Student Competencies (15 Areas)
        </h2>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="px-4 py-2.5 font-semibold">Skill Area</th>
                  <th className="px-4 py-2.5 font-semibold">Target Level</th>
                  <th className="px-4 py-2.5 font-semibold">How Instructor Verifies Mastery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {FINAL_COMPETENCIES.map((c, idx) => (
                  <tr key={c.skill} className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                    <td className="px-4 py-2.5 font-semibold text-slate-900 whitespace-nowrap">{c.skill}</td>
                    <td className="px-4 py-2.5 text-blue-800 font-medium">{c.target}</td>
                    <td className="px-4 py-2.5 text-slate-700">{c.check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
