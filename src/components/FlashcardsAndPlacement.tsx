import React, { useMemo, useState } from 'react';
import { CheckCircle2, Compass, Layers, RotateCcw } from 'lucide-react';
import { GLOSSARY, GENERAL_SHORTCUTS, WORD_SHORTCUTS } from '../data/referencesData';
import { PLACEMENT_QUESTIONS } from '../data/standardsData';

const MASTERED_KEY = 'jcma_flashcards_mastered_v1';

export const FlashcardsAndPlacement: React.FC<{ onOpenModule: (moduleId: string) => void }> = ({
  onOpenModule,
}) => {
  const [mode, setMode] = useState<'flashcards' | 'placement'>('flashcards');
  const [deckType, setDeckType] = useState<'glossary' | 'shortcuts'>('glossary');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Record<string, boolean>>(() => {
    try {
      const s = localStorage.getItem(MASTERED_KEY);
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });

  const deck = useMemo(() => {
    if (deckType === 'glossary') {
      return GLOSSARY.map((g) => ({ id: `g-${g.term}`, front: g.term, back: g.definition }));
    }
    return [...GENERAL_SHORTCUTS, ...WORD_SHORTCUTS].map(([k, v]) => ({
      id: `s-${k}-${v}`,
      front: k,
      back: v,
    }));
  }, [deckType]);

  const safeIdx = cardIdx % Math.max(1, deck.length);
  const currentCard = deck[safeIdx];
  const masteredCount = deck.filter((c) => mastered[c.id]).length;

  const markCard = (isMastered: boolean) => {
    const next = { ...mastered, [currentCard.id]: isMastered };
    setMastered(next);
    try { localStorage.setItem(MASTERED_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setFlipped(false);
    setCardIdx((prev) => (prev + 1) % deck.length);
  };

  // Placement diagnostic state
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const placementScore = PLACEMENT_QUESTIONS.reduce(
    (acc, q, i) => (picks[i] === q.correct ? acc + 1 : acc),
    0
  );

  const recommendation =
    placementScore <= 3
      ? { moduleId: 'module-1', label: 'Start at Module 1 (Beginner Foundation)' }
      : placementScore <= 6
      ? { moduleId: 'module-8', label: 'Start at Module 8 (Office & Digital Creativity)' }
      : placementScore <= 8
      ? { moduleId: 'module-14', label: 'Start at Module 14 (Safety, Design & Networking)' }
      : { moduleId: 'module-17', label: 'Start at Module 17 (Scratch, Web, Python & AI)' };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Smart Study Tools · Spaced Repetition &amp; Diagnostic Placement
        </div>
        <h1 className="font-display text-3xl font-bold text-slate-900">
          Flashcards &amp; Placement Check
        </h1>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('flashcards')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
            mode === 'flashcards' ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <Layers className="w-4 h-4" />
          Study Flashcards
        </button>
        <button
          type="button"
          onClick={() => setMode('placement')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer ${
            mode === 'placement' ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-slate-700'
          }`}
        >
          <Compass className="w-4 h-4" />
          Placement Diagnostic Check
        </button>
      </div>

      {mode === 'flashcards' && currentCard && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setDeckType('glossary'); setCardIdx(0); setFlipped(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  deckType === 'glossary' ? 'bg-blue-50 text-blue-900 border border-blue-300' : 'bg-slate-50 text-slate-600 border border-slate-200'
                }`}
              >
                Glossary ({GLOSSARY.length})
              </button>
              <button
                type="button"
                onClick={() => { setDeckType('shortcuts'); setCardIdx(0); setFlipped(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  deckType === 'shortcuts' ? 'bg-blue-50 text-blue-900 border border-blue-300' : 'bg-slate-50 text-slate-600 border border-slate-200'
                }`}
              >
                Shortcuts ({GENERAL_SHORTCUTS.length + WORD_SHORTCUTS.length})
              </button>
            </div>
            <div className="text-xs font-semibold text-emerald-700 tabular-nums">
              {masteredCount}/{deck.length} Mastered · Card {safeIdx + 1} of {deck.length}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[210px] rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white hover:border-blue-400 p-8 text-center flex flex-col items-center justify-center transition-colors cursor-pointer"
          >
            <div className="text-xs font-semibold text-blue-600 mb-3">
              {flipped ? 'Answer / Meaning (click to flip back)' : 'Term / Shortcut (click to reveal answer)'}
            </div>
            <div className={`font-display font-bold text-slate-900 ${flipped ? 'text-lg sm:text-xl leading-relaxed font-sans font-medium' : 'text-2xl sm:text-4xl'}`}>
              {flipped ? currentCard.back : currentCard.front}
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => markCard(false)}
              className="px-4 py-2.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-sm font-semibold cursor-pointer"
            >
              Practise Again
            </button>
            <button
              type="button"
              onClick={() => markCard(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              I Know This
            </button>
          </div>
        </section>
      )}

      {mode === 'placement' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <p className="text-sm text-slate-600">
            Answer 10 quick questions to discover the ideal starting module for this learner.
          </p>
          <ol className="space-y-4">
            {PLACEMENT_QUESTIONS.map((q, i) => (
              <li key={i} className="pb-4 border-b border-slate-100 last:border-b-0">
                <p className="font-medium text-sm text-slate-900 mb-2">
                  {i + 1}. {q.question}
                </p>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt, oi) => {
                    const chosen = picks[i] === oi;
                    let cls = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
                    if (submitted) {
                      if (oi === q.correct) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                      else if (chosen) cls = 'bg-red-50 border-red-400 text-red-900';
                    } else if (chosen) {
                      cls = 'bg-blue-50 border-blue-600 text-blue-950 font-semibold';
                    }
                    return (
                      <button
                        key={oi}
                        type="button"
                        onClick={() => !submitted && setPicks((p) => ({ ...p, [i]: oi }))}
                        className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
            >
              Get Recommendation ({Object.keys(picks).length}/10)
            </button>
            <button
              type="button"
              onClick={() => { setPicks({}); setSubmitted(false); }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {submitted && (
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-blue-950">
                Score: <strong className="tabular-nums">{placementScore} / 10</strong> — Recommended Path:{' '}
                <strong>{recommendation.label}</strong>
              </div>
              <button
                type="button"
                onClick={() => onOpenModule(recommendation.moduleId)}
                className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Open Recommended Module
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
