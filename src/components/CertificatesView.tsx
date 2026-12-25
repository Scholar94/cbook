import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, CloudUpload, Lock, Printer, ShieldCheck } from 'lucide-react';
import {
  CERTIFICATE_LEVELS,
  CLASSROOM_CHALLENGES,
  FINAL_COMPETENCIES,
  TEACHING_STRATEGIES,
} from '../data/referencesData';
import { useFirebaseAuth } from './AuthContext';
import {
  CloudCertificateRecord,
  lookupVerifiedCertificate,
  registerVerifiedCertificate,
} from '../lib/cloudSync';

function computeVerifyHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 6);
}

const VerificationMatrix: React.FC<{ code: string }> = ({ code }) => {
  const cells: boolean[] = [];
  for (let i = 0; i < 49; i++) {
    const ch = code.charCodeAt(i % code.length) || 65;
    cells.push(((ch + i * 17) % 3) !== 0);
  }
  return (
    <svg viewBox="0 0 70 70" className="w-16 h-16 border border-slate-300 bg-white p-1 rounded" role="img" aria-label={`Verification code matrix for ${code}`}>
      {cells.map((filled, idx) => {
        const x = (idx % 7) * 10;
        const y = Math.floor(idx / 7) * 10;
        const corner =
          (idx < 2 || idx === 7 || idx === 8) ||
          ((idx % 7 >= 5) && y < 20) ||
          ((idx % 7 < 2) && y >= 50);
        return (
          <rect
            key={idx}
            x={x + 1}
            y={y + 1}
            width="8"
            height="8"
            rx="1"
            fill={corner || filled ? '#0f172a' : '#f1f5f9'}
          />
        );
      })}
    </svg>
  );
};

export const CertificatesView: React.FC<{ readModulesCount?: number }> = ({ readModulesCount = 0 }) => {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [studentName, setStudentName] = useState('John Okafor');
  const [institution, setInstitution] = useState('Junior Computer Mastery Academy');
  const [instructor, setInstructor] = useState('Mr / Mrs [Instructor Name]');
  const [dateStr, setDateStr] = useState(new Date().toISOString().slice(0, 10));
  const [certNo, setCertNo] = useState('JCMA-2026-001');
  const [verifyInput, setVerifyInput] = useState('');
  const [regStatus, setRegStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [regMsg, setRegMsg] = useState<string | null>(null);
  const [onlineLookup, setOnlineLookup] = useState<'idle' | 'checking' | 'found' | 'missing'>('idle');
  const [foundCert, setFoundCert] = useState<CloudCertificateRecord | null>(null);
  const { user } = useFirebaseAuth();

  const activeCert = CERTIFICATE_LEVELS.find((c) => c.level === selectedLevel) || CERTIFICATE_LEVELS[0];
  const thresholdFor = (level: number) => level * 5;
  const verifyCode = useMemo(
    () => `JCMA-L${activeCert.level}-${computeVerifyHash(`${studentName}|${activeCert.level}|${dateStr}|${certNo}`)}`,
    [activeCert.level, studentName, dateStr, certNo]
  );

  const verifyMatch = verifyInput.trim().toUpperCase() === verifyCode;

  const handleRegisterOnline = async () => {
    if (!user) return;
    setRegStatus('saving');
    setRegMsg(null);
    try {
      await registerVerifiedCertificate(user.uid, {
        verifyCode,
        studentName,
        institution,
        instructor,
        level: activeCert.level,
        certNo,
        dateStr,
      });
      setRegStatus('saved');
      setRegMsg(`Registered ${verifyCode} online.`);
    } catch {
      setRegStatus('error');
      setRegMsg('Could not register right now.');
    }
  };

  const handleVerifyOnline = async () => {
    const code = verifyInput.trim().toUpperCase();
    if (!code) return;
    setOnlineLookup('checking');
    setFoundCert(null);
    try {
      const rec = await lookupVerifiedCertificate(code);
      if (rec) {
        setFoundCert(rec);
        setOnlineLookup('found');
      } else {
        setOnlineLookup('missing');
      }
    } catch {
      setOnlineLookup('missing');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-12">
      {/* Header */}
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Parts Eight, Nine &amp; Ten · Teaching Strategies, Verified Certificates &amp; Competencies
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Certification Framework &amp; Educator Guide
        </h1>
        <p className="mt-2 text-[15.5px] text-slate-600 max-w-2xl leading-relaxed">
          Four editable, printable internal training certificates with unique verification IDs and QR-style verification stamps—automatically tracked as modules are completed.
        </p>
      </div>

      {/* Editable Certificate Studio */}
      <section className="space-y-6">
        <div className="no-print rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
              {CERTIFICATE_LEVELS.map((c) => {
                const unlocked = readModulesCount >= thresholdFor(c.level);
                return (
                  <button
                    key={c.level}
                    type="button"
                    onClick={() => setSelectedLevel(c.level)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedLevel === c.level ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {unlocked ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Lock className="w-3 h-3 text-slate-400" />}
                    Level {c.level} ({thresholdFor(c.level)}m)
                  </button>
                );
              })}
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

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-slate-600">
                Progress: <strong>{readModulesCount}/20</strong> modules read ·{' '}
                {readModulesCount >= thresholdFor(activeCert.level) ? (
                  <span className="text-emerald-700 font-semibold">Level {activeCert.level} Unlocked!</span>
                ) : (
                  <span>Complete {thresholdFor(activeCert.level) - readModulesCount} more module(s) to auto-unlock Level {activeCert.level} (teachers may still print manually).</span>
                )}
              </span>
              {user && (
                <button
                  type="button"
                  onClick={handleRegisterOnline}
                  disabled={regStatus === 'saving'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold cursor-pointer disabled:opacity-60"
                >
                  <CloudUpload className="w-3.5 h-3.5" />
                  {regStatus === 'saving' ? 'Registering…' : 'Register Online'}
                </button>
              )}
              {regMsg && (
                <span className={`font-semibold ${regStatus === 'saved' ? 'text-emerald-700' : 'text-red-600'}`}>
                  {regMsg}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={verifyInput}
                onChange={(e) => {
                  setVerifyInput(e.target.value);
                  setOnlineLookup('idle');
                  setFoundCert(null);
                }}
                placeholder={`Verify ID (e.g. ${verifyCode})`}
                className="w-52 px-2.5 py-1.5 rounded border border-slate-300 font-mono text-[11px]"
              />
              <button
                type="button"
                onClick={handleVerifyOnline}
                disabled={onlineLookup === 'checking' || !verifyInput.trim()}
                className="px-2.5 py-1.5 rounded border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 font-semibold text-[11px] cursor-pointer disabled:opacity-50"
              >
                {onlineLookup === 'checking' ? 'Checking…' : 'Verify Online'}
              </button>
              {verifyInput.trim() && onlineLookup === 'idle' && (
                <span className={`font-semibold inline-flex items-center gap-1 ${verifyMatch ? 'text-emerald-700' : 'text-slate-500'}`}>
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {verifyMatch ? 'Local Match' : 'Click Verify Online'}
                </span>
              )}
              {onlineLookup === 'found' && foundCert && (
                <span className="font-semibold inline-flex items-center gap-1 text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified: {foundCert.studentName} (L{foundCert.level}, {foundCert.dateStr})
                </span>
              )}
              {onlineLookup === 'missing' && (
                <span className="font-semibold text-red-600">Not found in online registry</span>
              )}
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-6 border-t border-slate-300 text-xs sm:text-sm text-slate-700 items-center">
              <div>
                <div className="font-semibold text-slate-900">{dateStr || '[Date]'}</div>
                <div className="text-xs text-slate-500 mt-0.5">Date Awarded</div>
              </div>
              <div>
                <div className="font-semibold text-slate-900">{instructor || '[Instructor]'}</div>
                <div className="text-xs text-slate-500 mt-0.5">Instructor / Signature</div>
              </div>
              <div>
                <div className="font-mono font-semibold text-slate-900 tabular-nums text-xs">{verifyCode}</div>
                <div className="text-xs text-slate-500 mt-0.5">Verification ID</div>
              </div>
              <div className="flex justify-center">
                <VerificationMatrix code={verifyCode} />
              </div>
            </div>
            <p className="text-[11px] text-slate-500 mt-6 italic">
              Notice: This is an internal training centre/school achievement certificate awarded for course completion, not an external professional qualification. Certificate Ref: {certNo}.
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
