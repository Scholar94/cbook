import React, { useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { ModuleAssessment } from '../types/textbook';
import { PrintEdition } from '../data/i18n';

export const QUIZ_SCORES_KEY = 'jcma_quiz_scores_v1';

interface ModuleQuizProps {
  moduleNumber: number;
  moduleTitle: string;
  assessment: ModuleAssessment;
  printEdition?: PrintEdition;
  onScoreSaved?: (moduleNumber: number, score: number, total: number) => void;
}

export const ModuleQuiz: React.FC<ModuleQuizProps> = ({
  moduleNumber,
  moduleTitle,
  assessment,
  printEdition = 'teacher',
  onScoreSaved,
}) => {
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [revealedShort, setRevealedShort] = useState<Record<number, boolean>>({});
  const [showGuide, setShowGuide] = useState(false);
  const [order, setOrder] = useState<number[]>(() => assessment.mcqs.map((_, i) => i));
  const [retryOnlyWrong, setRetryOnlyWrong] = useState(false);

  const visibleIndices = useMemo(() => {
    if (!retryOnlyWrong || !submitted) return order;
    return order.filter((idx) => selected[idx] !== assessment.mcqs[idx].correctIndex);
  }, [order, retryOnlyWrong, submitted, selected, assessment.mcqs]);

  const score = assessment.mcqs.reduce((acc, q, i) => (selected[i] === q.correctIndex ? acc + 1 : acc), 0);
  const answeredCount = Object.keys(selected).length;

  const handleCheck = () => {
    setSubmitted(true);
    try {
      const raw = localStorage.getItem(QUIZ_SCORES_KEY);
      const map = raw ? JSON.parse(raw) : {};
      const prev = map[moduleNumber] || { best: 0, total: assessment.mcqs.length };
      map[moduleNumber] = {
        latest: score,
        best: Math.max(prev.best || 0, score),
        total: assessment.mcqs.length,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify(map));
    } catch {
      // ignore storage errors
    }
    onScoreSaved?.(moduleNumber, score, assessment.mcqs.length);
  };

  const handleReset = () => {
    setSelected({});
    setSubmitted(false);
    setRetryOnlyWrong(false);
  };

  const handleShuffle = () => {
    const next = [...order];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setSelected({});
    setSubmitted(false);
    setRetryOnlyWrong(false);
  };

  const handleRetryWrong = () => {
    const wrong = order.filter((idx) => selected[idx] !== assessment.mcqs[idx].correctIndex);
    if (wrong.length === 0) return;
    const nextSelected: Record<number, number> = {};
    order.forEach((idx) => {
      if (selected[idx] === assessment.mcqs[idx].correctIndex) nextSelected[idx] = selected[idx];
    });
    setSelected(nextSelected);
    setOrder(wrong);
    setSubmitted(false);
    setRetryOnlyWrong(false);
  };

  const showPrintAnswers = printEdition === 'teacher';

  return (
    <section className="mt-10 pt-8 border-t border-slate-200 print-break-before">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-blue-700 mb-1">
            Module {moduleNumber} Assessment · {moduleTitle}
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Exercises, Module Test {showPrintAnswers ? '& Marking Guide' : '(Student Workbook)'}
          </h3>
        </div>
        <button
          type="button"
          onClick={handleShuffle}
          className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Randomise Order
        </button>
      </div>

      {/* Section A: Multiple Choice */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
          <div>
            <h4 className="font-display text-lg font-semibold text-slate-900">
              A. Multiple-Choice Questions ({visibleIndices.length} Questions)
            </h4>
            <p className="text-sm text-slate-600">Choose the best answer for each question, then select Check Answers.</p>
          </div>
          {submitted && (
            <div className="text-sm font-semibold text-slate-900 tabular-nums">
              Score: <span className="text-blue-700">{score} / {assessment.mcqs.length}</span>
            </div>
          )}
        </div>

        <ol className="space-y-6">
          {visibleIndices.map((qIdx, displayPos) => {
            const q = assessment.mcqs[qIdx];
            const userChoice = selected[qIdx];
            const isCorrect = submitted && userChoice === q.correctIndex;
            const isWrong = submitted && userChoice !== undefined && userChoice !== q.correctIndex;

            return (
              <li key={qIdx} className="print-avoid-break">
                <p className="font-medium text-slate-900 text-[15px] mb-2.5">
                  <span className="tabular-nums mr-1.5">{displayPos + 1}.</span>
                  {q.question}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const picked = userChoice === optIdx;
                    let cls = 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-100';
                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (picked && optIdx !== q.correctIndex) {
                        cls = 'border-red-400 bg-red-50 text-red-950';
                      } else {
                        cls = 'border-slate-200 bg-white text-slate-500';
                      }
                    } else if (picked) {
                      cls = 'border-blue-600 bg-blue-50 text-blue-950 font-medium';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => !submitted && setSelected((prev) => ({ ...prev, [qIdx]: optIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-2 cursor-pointer ${cls}`}
                      >
                        <span className="font-semibold shrink-0">{letter}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div
                    className={`mt-2.5 text-xs sm:text-sm flex items-start gap-2 ${
                      isCorrect ? 'text-emerald-700' : isWrong ? 'text-red-700' : 'text-slate-600'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      <strong>Correct answer: {String.fromCharCode(65 + q.correctIndex)}.</strong> {q.explanation}
                    </span>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="no-print mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheck}
            className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Check Answers ({answeredCount}/{assessment.mcqs.length})
          </button>
          {submitted && score < assessment.mcqs.length && (
            <button
              type="button"
              onClick={handleRetryWrong}
              className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Retry Wrong Answers ({assessment.mcqs.length - score})
            </button>
          )}
          <button
            type="button"
            onClick={() => { setOrder(assessment.mcqs.map((_, i) => i)); handleReset(); }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Quiz
          </button>
        </div>

        {showPrintAnswers && (
          <div className="print-only mt-4 pt-3 border-t border-slate-200 text-xs text-slate-700">
            <strong>Teacher MCQ Answer Key:</strong>{' '}
            {assessment.mcqs.map((q, idx) => `${idx + 1}. ${String.fromCharCode(65 + q.correctIndex)}`).join(' · ')}
          </div>
        )}
      </div>

      {/* Section B: Short Answer */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 print-avoid-break">
        <h4 className="font-display text-lg font-semibold text-slate-900 mb-3">
          B. Short-Answer Questions
        </h4>
        <ol className="space-y-4">
          {assessment.shortAnswers.map((sa, idx) => {
            const isOpen = !!revealedShort[idx];
            return (
              <li key={idx} className="pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                <p className="text-[15px] font-medium text-slate-900">
                  {idx + 1}. {sa.question}
                </p>
                <button
                  type="button"
                  onClick={() => setRevealedShort((p) => ({ ...p, [idx]: !p[idx] }))}
                  className="no-print mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  {isOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {isOpen ? 'Hide Model Answer' : 'Show Model Answer'}
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5">
                    <strong>Model Answer:</strong> {sa.answer}
                  </p>
                )}
                {showPrintAnswers ? (
                  <p className="print-only mt-1 text-xs text-slate-600">
                    <strong>Answer:</strong> {sa.answer}
                  </p>
                ) : (
                  <div className="print-only mt-2 border-b border-dashed border-slate-300 h-6" />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Section C & D: Practicals & Homework */}
      <div className="grid gap-5 md:grid-cols-2 mb-6">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 print-avoid-break">
          <h4 className="font-display text-base font-semibold text-emerald-950 mb-2.5">
            C. Practical Questions &amp; Activities
          </h4>
          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-800 leading-relaxed">
            {assessment.practicalTasks.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 print-avoid-break">
          <h4 className="font-display text-base font-semibold text-amber-950 mb-2.5">
            D. Homework Assignment
          </h4>
          <p className="text-sm text-slate-800 leading-relaxed">{assessment.assignment}</p>
        </div>
      </div>

      {/* Section E: Module Test & Marking Guide */}
      <div className="rounded-xl border border-slate-300 bg-slate-50 p-5 sm:p-6 print-avoid-break">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h4 className="font-display text-base font-semibold text-slate-900">
            E. {assessment.moduleTestTitle}
          </h4>
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="no-print text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer"
          >
            {showGuide ? 'Hide Marking Guide' : 'Show Marking Guide'}
          </button>
        </div>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-800">
          {assessment.moduleTestQuestions.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ol>

        {showGuide && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="text-xs font-semibold text-slate-700 mb-2">Teacher&apos;s Marking Guide</div>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {assessment.markingGuide.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
        )}
        {showPrintAnswers && (
          <div className="print-only mt-3 pt-3 border-t border-slate-200 text-xs text-slate-700">
            <strong>Marking Guide:</strong> {assessment.markingGuide.join(' | ')}
          </div>
        )}
      </div>
    </section>
  );
};

