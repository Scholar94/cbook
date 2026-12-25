import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import { EDITORIAL_METADATA, STANDARDS_MATRIX } from '../data/standardsData';

export const StandardsView: React.FC<{ onOpenModule?: (moduleId: string) => void }> = ({ onOpenModule }) => {
  const [query, setQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<'all' | 'support' | 'core' | 'stretch'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STANDARDS_MATRIX;
    return STANDARDS_MATRIX.filter(
      (row) =>
        row.title.toLowerCase().includes(q) ||
        row.ukKs2.toLowerCase().includes(q) ||
        row.csta1B.toLowerCase().includes(q) ||
        row.iste.toLowerCase().includes(q) ||
        row.unesco.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          International Curriculum Alignment · {EDITORIAL_METADATA.edition}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Global Standards Matrix &amp; Differentiated Tracks
        </h1>
        <p className="mt-2 text-[15px] text-slate-600 max-w-3xl">
          Every module is mapped to four recognised international frameworks—<strong>UK National Curriculum (KS2)</strong>, <strong>CSTA K–12 CS Standards (1B)</strong>, <strong>ISTE Standards for Students</strong>, and <strong>UNESCO Digital Literacy</strong>—plus Support, Core, and Stretch learning pathways.
        </p>
      </div>

      {/* Filters */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by module, UK KS2, CSTA, ISTE, or UNESCO…"
          className="w-full sm:w-80 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'support', 'core', 'stretch'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTrackFilter(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer ${
                trackFilter === t ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t === 'all' ? 'All Tracks' : `${t} Track`}
            </button>
          ))}
        </div>
      </div>

      {/* Standards Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="bg-blue-900 text-white">
                <th className="px-3.5 py-3 font-semibold whitespace-nowrap">Module</th>
                <th className="px-3.5 py-3 font-semibold">UK KS2 Computing</th>
                <th className="px-3.5 py-3 font-semibold">CSTA 1B</th>
                <th className="px-3.5 py-3 font-semibold">ISTE Students</th>
                <th className="px-3.5 py-3 font-semibold">UNESCO Framework</th>
                <th className="px-3.5 py-3 font-semibold">Differentiated Task Focus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((r, i) => (
                <tr key={r.moduleNumber} className={i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="px-3.5 py-3 font-semibold text-slate-900 whitespace-nowrap">
                    {onOpenModule ? (
                      <button
                        type="button"
                        onClick={() => onOpenModule(`module-${r.moduleNumber}`)}
                        className="text-blue-700 hover:underline text-left cursor-pointer"
                      >
                        M{r.moduleNumber}. {r.title}
                      </button>
                    ) : (
                      `M${r.moduleNumber}. ${r.title}`
                    )}
                  </td>
                  <td className="px-3.5 py-3 text-slate-700">{r.ukKs2}</td>
                  <td className="px-3.5 py-3 font-mono text-xs text-blue-900">{r.csta1B}</td>
                  <td className="px-3.5 py-3 text-slate-700">{r.iste}</td>
                  <td className="px-3.5 py-3 text-slate-700">{r.unesco}</td>
                  <td className="px-3.5 py-3 text-xs text-slate-700 space-y-1 min-w-[230px]">
                    {(trackFilter === 'all' || trackFilter === 'support') && (
                      <div><strong className="text-emerald-700">Support:</strong> {r.supportTrack}</div>
                    )}
                    {(trackFilter === 'all' || trackFilter === 'core') && (
                      <div><strong className="text-blue-800">Core:</strong> {r.coreTrack}</div>
                    )}
                    {(trackFilter === 'all' || trackFilter === 'stretch') && (
                      <div><strong className="text-amber-800">Stretch:</strong> {r.stretchTrack}</div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editorial Metadata, Review Log & Privacy Compliance */}
      <div className="grid gap-5 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-3 print-avoid-break">
          <div className="flex items-center gap-2 text-blue-800 font-display font-bold text-lg">
            <Award className="w-5 h-5" />
            Editorial &amp; Publishing Metadata
          </div>
          <ul className="text-sm text-slate-700 space-y-1.5">
            <li><strong>Edition:</strong> {EDITORIAL_METADATA.edition}</li>
            <li><strong>Curriculum Version:</strong> {EDITORIAL_METADATA.curriculumVersion}</li>
            <li><strong>Publisher Identifier:</strong> {EDITORIAL_METADATA.isbnPlaceholder}</li>
            <li><strong>Licence:</strong> {EDITORIAL_METADATA.licence}</li>
          </ul>
          <div className="pt-3 border-t border-slate-100">
            <div className="text-xs font-semibold text-slate-900 mb-2">Annual Curriculum &amp; Software Review Log</div>
            <div className="space-y-2 text-xs text-slate-600">
              {EDITORIAL_METADATA.softwareReviewLog.map((item) => (
                <div key={item.area} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>{item.year} · {item.area}:</strong> {item.update}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 space-y-3 print-avoid-break">
          <div className="flex items-center gap-2 text-emerald-900 font-display font-bold text-lg">
            <ShieldCheck className="w-5 h-5" />
            Child Privacy &amp; Compliance Charter
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">
            {EDITORIAL_METADATA.complianceNote}
          </p>
          <ul className="text-sm text-slate-800 space-y-1.5 list-disc pl-5">
            <li><strong>UK Children&apos;s Code (AADC):</strong> High privacy by default, clear child-friendly wording, zero dark patterns.</li>
            <li><strong>GDPR-K &amp; COPPA Readiness:</strong> No ads, no external analytics cookies, and supervised school/parent consent for optional accounts.</li>
            <li><strong>Offline Sovereignty:</strong> Quiz scores, typing bests, and portfolio records live right in the browser unless you explicitly opt into cloud sync.</li>
          </ul>
          <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-900">
            <Globe2 className="w-4 h-4" />
            Supports British &amp; US English, French, Spanish, Yoruba, and Arabic (RTL)
          </div>
        </section>
      </div>
    </div>
  );
};
