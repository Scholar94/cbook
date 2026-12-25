/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Menu,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { MODULES_1_4 } from './data/modules_1_4';
import { MODULES_5_8 } from './data/modules_5_8';
import { MODULES_9_12 } from './data/modules_9_12';
import { MODULES_13_16 } from './data/modules_13_16';
import { MODULES_17_20 } from './data/modules_17_20';
import { ADVANCED_SKILLS } from './data/advancedSkills';
import {
  BOOK_META,
  EQUIPMENT_AND_SOFTWARE,
  FRONT_MATTER_SECTIONS,
  LEARNING_OBJECTIVES_21,
  LIST_OF_ILLUSTRATIONS,
  LIST_OF_TABLES,
} from './data/frontMatter';
import { PORTFOLIO_PROJECTS } from './data/portfolioData';
import { ABBREVIATIONS } from './data/referencesData';
import { ModuleData } from './types/textbook';
import { BookCoverGraphic } from './components/Diagrams';
import { ContentBlockRenderer } from './components/TextbookBlocks';
import { ModuleQuiz } from './components/ModuleQuiz';
import { TimetableView } from './components/TimetableView';
import { PortfolioView } from './components/PortfolioView';
import { AssessmentExamView } from './components/AssessmentExamView';
import { CertificatesView } from './components/CertificatesView';
import { ReferenceView } from './components/ReferenceView';
import { InteractiveLabsView } from './components/InteractiveLabsView';
import { StandardsView } from './components/StandardsView';
import { FlashcardsAndPlacement } from './components/FlashcardsAndPlacement';
import { TeacherDashboardView } from './components/TeacherDashboardView';
import { GlobalSearchModal, SearchHit } from './components/GlobalSearchModal';
import { ReadAloudControl } from './components/ReadAloudControl';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { CloudSyncButton } from './components/AuthControls';
import { useFirebaseAuth } from './components/AuthContext';
import {
  ensureUserProfile,
  loadLearningProgress,
  saveLearningProgress,
  updateUserPreferences,
} from './lib/cloudSync';
import { QUIZ_SCORES_KEY } from './components/ModuleQuiz';
import { LOCALES, LocaleCode, PrintEdition, UserRole } from './data/i18n';
import { STANDARDS_MATRIX } from './data/standardsData';

type TopSection =
  | 'book'
  | 'labs'
  | 'standards'
  | 'classroom'
  | 'timetable'
  | 'projects'
  | 'exams'
  | 'certificates'
  | 'references'
  | 'flashcards';

const ALL_MODULES: ModuleData[] = [
  ...MODULES_1_4,
  ...MODULES_5_8,
  ...MODULES_9_12,
  ...MODULES_13_16,
  ...MODULES_17_20,
];

const READ_STORAGE_KEY = 'jcma_read_modules_v1';

export default function App() {
  const [section, setSection] = useState<TopSection>('book');
  const [bookView, setBookView] = useState<string>('front-matter'); // 'front-matter' | 'module-1'..'module-20' | 'advanced-skills' | 'full-book'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [printNotice, setPrintNotice] = useState<string | null>(null);
  const fullBookRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const [readModules, setReadModules] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(READ_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [localeCode, setLocaleCode] = useState<LocaleCode>(() => {
    try { return (localStorage.getItem('jcma_locale_v1') as LocaleCode) || 'en-GB'; } catch { return 'en-GB'; }
  });
  const [role, setRole] = useState<UserRole>(() => {
    try { return (localStorage.getItem('jcma_role_v1') as UserRole) || 'student'; } catch { return 'student'; }
  });
  const [printEdition, setPrintEdition] = useState<PrintEdition>(() => {
    try { return (localStorage.getItem('jcma_edition_v1') as PrintEdition) || 'teacher'; } catch { return 'teacher'; }
  });
  const [fontScale, setFontScale] = useState<0 | 1 | 2>(() => {
    try { return (Number(localStorage.getItem('jcma_font_scale_v1')) as 0 | 1 | 2) || 0; } catch { return 0; }
  });
  const [dyslexic, setDyslexic] = useState<boolean>(() => {
    try { return localStorage.getItem('jcma_dyslexic_v1') === '1'; } catch { return false; }
  });
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    try { return localStorage.getItem('jcma_contrast_v1') === '1'; } catch { return false; }
  });

  const locale = LOCALES[localeCode] || LOCALES['en-GB'];
  const { user, authReady } = useFirebaseAuth();
  const cloudHydratedRef = useRef<string | null>(null);
  const saveTimerRef = useRef<number | null>(null);
  const prefsTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try { localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(readModules)); } catch { /* ignore */ }
  }, [readModules]);

  // Hydrate learner profile and progress from Firestore when signed in
  useEffect(() => {
    if (!authReady || !user) {
      cloudHydratedRef.current = null;
      return;
    }
    const uid = user.uid;
    let cancelled = false;
    (async () => {
      try {
        await ensureUserProfile(user, { role, localeCode, printEdition });
        const remote = await loadLearningProgress(uid);
        if (cancelled) return;
        if (remote) {
          setReadModules((prev) => {
            const merged = { ...prev };
            remote.readModules.forEach((id) => {
              merged[id] = true;
            });
            return merged;
          });
          try {
            const localRaw = localStorage.getItem(QUIZ_SCORES_KEY);
            const localScores = localRaw
              ? (JSON.parse(localRaw) as Record<string, { best: number; total: number }>)
              : {};
            const mergedScores = { ...localScores };
            Object.entries(remote.quizScores).forEach(([k, v]) => {
              if (!mergedScores[k] || v.best > mergedScores[k].best) {
                mergedScores[k] = v;
              }
            });
            localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify(mergedScores));
            const localWpm = Number(localStorage.getItem('jcma_best_wpm_v1') || 0);
            if (remote.bestWpm > localWpm) {
              localStorage.setItem('jcma_best_wpm_v1', String(remote.bestWpm));
            }
          } catch { /* ignore */ }
        }
        cloudHydratedRef.current = uid;
      } catch {
        // Offline or permission error already logged by handleFirestoreError
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authReady, user?.uid]);

  // Debounced save of reading progress, quiz scores, and typing best WPM
  useEffect(() => {
    if (!authReady || !user || cloudHydratedRef.current !== user.uid) return;
    if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    const uid = user.uid;
    saveTimerRef.current = window.setTimeout(() => {
      let quizScores: Record<string, { best: number; total: number }> = {};
      let bestWpm = 0;
      try {
        const raw = localStorage.getItem(QUIZ_SCORES_KEY);
        quizScores = raw ? JSON.parse(raw) : {};
        bestWpm = Number(localStorage.getItem('jcma_best_wpm_v1') || 0);
      } catch { /* ignore */ }
      const readList = Object.entries(readModules)
        .filter(([, done]) => done)
        .map(([id]) => id);
      saveLearningProgress(uid, { readModules: readList, quizScores, bestWpm }).catch(() => {});
    }, 1200);
    return () => {
      if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
    };
  }, [authReady, user?.uid, readModules]);

  // Debounced save of user preferences
  useEffect(() => {
    if (!authReady || !user || cloudHydratedRef.current !== user.uid) return;
    if (prefsTimerRef.current) window.clearTimeout(prefsTimerRef.current);
    const uid = user.uid;
    const displayName = user.displayName || 'Learner';
    prefsTimerRef.current = window.setTimeout(() => {
      updateUserPreferences(uid, { displayName, role, localeCode, printEdition }).catch(() => {});
    }, 1200);
    return () => {
      if (prefsTimerRef.current) window.clearTimeout(prefsTimerRef.current);
    };
  }, [authReady, user?.uid, role, localeCode, printEdition]);

  useEffect(() => {
    try { localStorage.setItem('jcma_locale_v1', localeCode); } catch { /* ignore */ }
    document.documentElement.lang = localeCode;
    document.documentElement.dir = locale.dir;
  }, [localeCode, locale.dir]);

  useEffect(() => {
    try {
      localStorage.setItem('jcma_role_v1', role);
      localStorage.setItem('jcma_edition_v1', printEdition);
      localStorage.setItem('jcma_font_scale_v1', String(fontScale));
      localStorage.setItem('jcma_dyslexic_v1', dyslexic ? '1' : '0');
      localStorage.setItem('jcma_contrast_v1', highContrast ? '1' : '0');
    } catch { /* ignore */ }
  }, [role, printEdition, fontScale, dyslexic, highContrast]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleClearAllData = () => {
    try {
      const toRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('jcma_')) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } catch { /* ignore */ }
    setReadModules({});
  };

  const handleSearchSelect = (hit: SearchHit) => {
    if (hit.target.type === 'module') {
      openBookPage(hit.target.moduleId);
    } else {
      setSection(hit.target.section as TopSection);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeModule = useMemo(
    () => ALL_MODULES.find((m) => m.id === bookView) || null,
    [bookView]
  );

  const completedModulesCount = ALL_MODULES.filter((m) => readModules[m.id]).length;

  const openBookPage = (targetId: string) => {
    setSection('book');
    setBookView(targetId);
    setSidebarOpen(false);
    setPrintNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleRead = (moduleId: string) => {
    setReadModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const handleDownloadPrintableHtml = (scope: 'full' | 'page' = 'full') => {
    const sourceEl = scope === 'full' && fullBookRef.current ? fullBookRef.current : mainRef.current;
    if (!sourceEl) return;

    const clone = sourceEl.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.no-print').forEach((el) => el.remove());

    let collectedCss = '';
    Array.from(document.styleSheets).forEach((sheet) => {
      try {
        const rules = sheet.cssRules;
        if (rules) {
          Array.from(rules).forEach((rule) => {
            collectedCss += `${rule.cssText}\n`;
          });
        }
      } catch {
        // Ignore cross-origin stylesheet restrictions
      }
    });

    const fontLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .map((l) => l.outerHTML)
      .join('\n');

    const title =
      scope === 'full'
        ? 'Junior Computer Mastery Academy — Complete Printable Textbook'
        : 'Junior Computer Mastery Academy — Printable Page';
    const fileName =
      scope === 'full'
        ? 'Junior-Computer-Mastery-Academy-Complete-Textbook.html'
        : 'Junior-Computer-Mastery-Academy-Page.html';

    const htmlDoc = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  ${fontLinks}
  <style>
    ${collectedCss}
    body { background: #ffffff !important; color: #0f172a !important; margin: 0; padding: 24px; }
    .no-print { display: none !important; }
    .print-only { display: block !important; }
    .print-block, .print-full-width { display: block !important; max-width: 960px; margin: 0 auto !important; overflow: visible !important; }
    .export-toolbar { max-width: 960px; margin: 0 auto 24px; padding: 14px 18px; border: 1px solid #bfdbfe; background: #eff6ff; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; gap: 16px; font-family: system-ui, sans-serif; font-size: 14px; color: #1e3a8a; }
    .export-print-btn { background: #1d4ed8; color: #ffffff; border: 0; border-radius: 8px; padding: 9px 16px; font-weight: 600; cursor: pointer; white-space: nowrap; }
    @media print {
      body { padding: 0 !important; }
      .export-toolbar { display: none !important; }
      .print-full-width { max-width: 100% !important; }
    }
  </style>
</head>
<body>
  <div class="export-toolbar">
    <span><strong>Ready to print or save as PDF.</strong> Click the button or press Ctrl+P (Cmd+P on Mac).</span>
    <button class="export-print-btn" type="button" onclick="window.print()">Print / Save PDF</button>
  </div>
  <div class="print-block print-full-width">${clone.innerHTML}</div>
</body>
</html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    setPrintNotice(
      'Printable HTML file downloaded! Open it in your browser and press Ctrl+P (Cmd+P on Mac) → Save as PDF.'
    );
  };

  const handlePrint = (scope: 'full' | 'page' = 'page') => {
    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    try {
      window.print();
      if (inIframe) {
        setPrintNotice(
          'Some browser preview frames block direct printing. If the print dialogue did not open, click "Download Printable Copy", open the downloaded file in a new tab, and press Ctrl+P (Cmd+P on Mac) → Save as PDF.'
        );
      } else {
        setPrintNotice(null);
      }
    } catch {
      handleDownloadPrintableHtml(scope);
    }
  };

  const currentIdx = activeModule ? ALL_MODULES.findIndex((m) => m.id === activeModule.id) : -1;
  const prevModule = currentIdx > 0 ? ALL_MODULES[currentIdx - 1] : null;
  const nextModule = currentIdx >= 0 && currentIdx < ALL_MODULES.length - 1 ? ALL_MODULES[currentIdx + 1] : null;

  const renderModuleArticle = (mod: ModuleData, isFullBook = false) => {
    const std = STANDARDS_MATRIX.find((s) => s.moduleNumber === mod.number);
    const narrationText = `${mod.title}. ${mod.introduction} Learning objectives: ${mod.objectives.join('. ')}. ${mod.summary}`;

    return (
    <article key={mod.id} className={`max-w-4xl mx-auto ${isFullBook ? 'print-break-before pt-8' : ''}`}>
      {/* Module Opener Banner */}
      <header className="rounded-2xl bg-gradient-to-br from-blue-900 via-blue-800 to-teal-800 text-white p-7 sm:p-10 mb-6 print-avoid-break">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-blue-100 mb-3">
          <span>
            Part {mod.partNumber} · Module {mod.number} of 20 · {mod.duration} · {mod.level}
          </span>
          {!isFullBook && (
            <div className="no-print flex flex-wrap items-center gap-2">
              <ReadAloudControl text={narrationText} locale={locale} />
              <button
                type="button"
                onClick={() => toggleRead(mod.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  readModules[mod.id]
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {readModules[mod.id] ? 'Completed' : 'Mark Read'}
              </button>
            </div>
          )}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white text-balance leading-tight">
          {mod.title}
        </h1>
        <p className="mt-4 text-[15.5px] leading-relaxed text-blue-50/95 max-w-2xl">
          {mod.introduction}
        </p>
        <div className="mt-6 pt-5 border-t border-white/20">
          <div className="text-xs font-semibold text-amber-300 mb-2">
            Module Learning Objectives
          </div>
          <ul className="grid gap-1.5 sm:grid-cols-2 text-sm text-blue-50 list-disc pl-5">
            {mod.objectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>
      </header>

      {/* International Standards & Differentiated Learning Tracks */}
      {std && (
        <section className="mb-8 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 print-avoid-break space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-blue-800">
              Standards: UK KS2 ({std.ukKs2}) · {std.csta1B} · {std.iste} · UNESCO: {std.unesco}
            </span>
            {!isFullBook && (
              <button
                type="button"
                onClick={() => { setSection('standards'); window.scrollTo({ top: 0 }); }}
                className="no-print text-blue-700 font-semibold hover:underline cursor-pointer"
              >
                Full Matrix →
              </button>
            )}
          </div>
          <div className="grid gap-2.5 sm:grid-cols-3 text-xs text-slate-700 pt-2 border-t border-slate-100">
            <div><strong className="text-emerald-700">Support Track:</strong> {std.supportTrack}</div>
            <div><strong className="text-blue-800">Core Track:</strong> {std.coreTrack}</div>
            <div><strong className="text-amber-800">Stretch Track:</strong> {std.stretchTrack}</div>
          </div>
        </section>
      )}

      {/* Chapters */}
      <div className="space-y-10">
        {mod.chapters.map((chapter) => (
          <section key={chapter.id} className="pb-6 border-b border-slate-200 last:border-b-0">
            <div className="mb-4">
              <div className="text-xs font-semibold text-blue-700 mb-1">
                Module {mod.number} · {chapter.number}
              </div>
              <h2 className="font-display text-2xl sm:text-[26px] font-bold text-slate-900 text-balance">
                {chapter.title}
              </h2>
            </div>
            {chapter.blocks.map((block, bIdx) => (
              <ContentBlockRenderer key={bIdx} block={block} />
            ))}
          </section>
        ))}
      </div>

      {/* Summary & Key Points */}
      <section className="my-8 grid gap-5 md:grid-cols-2 print-avoid-break">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-display text-base font-bold text-slate-900 mb-2">
            Module {mod.number} Summary
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">{mod.summary}</p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5">
          <h3 className="font-display text-base font-bold text-blue-950 mb-2">
            Key Points to Remember
          </h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800">
            {mod.keyPoints.map((kp, i) => <li key={i}>{kp}</li>)}
          </ul>
        </div>
      </section>

      {/* Interactive Module Assessment */}
      <ModuleQuiz
        moduleNumber={mod.number}
        moduleTitle={mod.title}
        assessment={mod.assessment}
        printEdition={printEdition}
      />

      {/* Previous / Next Navigation (Single-module reader only) */}
      {!isFullBook && (
        <div className="no-print mt-12 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          {prevModule ? (
            <button
              type="button"
              onClick={() => openBookPage(prevModule.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Module {prevModule.number}: {prevModule.title}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openBookPage('front-matter')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Front Matter</span>
            </button>
          )}

          {nextModule ? (
            <button
              type="button"
              onClick={() => openBookPage(nextModule.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-sm font-medium text-white cursor-pointer"
            >
              <span>Module {nextModule.number}: {nextModule.title}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => openBookPage('advanced-skills')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-sm font-medium text-white cursor-pointer"
            >
              <span>Additional Advanced Skills</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </article>
    );
  };

  const a11yClasses = [
    dyslexic ? 'a11y-dyslexic' : '',
    fontScale === 1 ? 'a11y-scale-lg' : fontScale === 2 ? 'a11y-scale-xl' : '',
    highContrast ? 'a11y-contrast' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div dir={locale.dir} className={`min-h-screen bg-slate-50 text-slate-900 flex flex-col print-block ${a11yClasses}`}>
      {/* Top Bar — clean single-row, three-zone contract */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <div className="flex items-center gap-3 min-w-0">
            {section === 'book' && (
              <button
                type="button"
                aria-label="Toggle chapter menu"
                onClick={() => setSidebarOpen((o) => !o)}
                className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => openBookPage('front-matter')}
              className="font-display text-base sm:text-lg font-bold tracking-tight text-blue-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {locale.brand}
            </button>
          </div>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {[
              { id: 'book', label: locale.navTextbook },
              { id: 'labs', label: locale.navLabs },
              { id: 'standards', label: locale.navStandards },
              { id: 'classroom', label: locale.navTeacher },
              { id: 'exams', label: locale.navExams },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSection(item.id as TopSection);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  section === item.id
                    ? 'border-blue-700 text-blue-800'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search + 1 Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search textbook (Ctrl+K)"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline">Ctrl+K</span>
            </button>
            <button
              type="button"
              onClick={() => handlePrint(bookView === 'full-book' ? 'full' : 'page')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              {locale.printBtn}
            </button>
          </div>
        </div>

        {/* Utility Bar: Language, Role, Print Edition, Accessibility & Install */}
        <div className="no-print border-t border-slate-100 bg-slate-50/90 px-4 sm:px-6 py-1.5">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex items-center gap-1">
                <span className="hidden sm:inline text-slate-500">Language:</span>
                <select
                  aria-label="Select language"
                  value={localeCode}
                  onChange={(e) => setLocaleCode(e.target.value as LocaleCode)}
                  className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-800 cursor-pointer"
                >
                  {Object.values(LOCALES).map((loc) => (
                    <option key={loc.code} value={loc.code}>{loc.label}</option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-1">
                <span className="hidden sm:inline text-slate-500">Role:</span>
                <select
                  aria-label="Select user role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-800 cursor-pointer"
                >
                  <option value="student">{locale.roleStudent}</option>
                  <option value="teacher">{locale.roleTeacher}</option>
                  <option value="parent">{locale.roleParent}</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-1">
                <span className="hidden sm:inline text-slate-500">Print Edition:</span>
                <select
                  aria-label="Select print edition"
                  value={printEdition}
                  onChange={(e) => setPrintEdition(e.target.value as PrintEdition)}
                  className="bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-800 cursor-pointer"
                >
                  <option value="teacher">{locale.editionTeacher}</option>
                  <option value="student">{locale.editionStudent}</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFontScale((s) => ((s + 1) % 3) as 0 | 1 | 2)}
                className="px-2 py-0.5 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-800 font-semibold cursor-pointer"
                title="Adjust text size"
              >
                {fontScale === 0 ? 'A' : fontScale === 1 ? 'A+' : 'A++'}
              </button>
              <button
                type="button"
                onClick={() => setDyslexic((d) => !d)}
                className={`px-2 py-0.5 rounded border cursor-pointer ${
                  dyslexic ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Dyslexia Font
              </button>
              <button
                type="button"
                onClick={() => setHighContrast((c) => !c)}
                className={`px-2 py-0.5 rounded border cursor-pointer ${
                  highContrast ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Contrast
              </button>
              <PWAInstallButton label={locale.installApp} />
              <CloudSyncButton />
            </div>
          </div>
        </div>

        {/* Mobile Secondary Scroll Bar */}
        <div className="md:hidden border-t border-slate-100 px-3 py-1.5 flex items-center gap-1 overflow-x-auto bg-white">
          {[
            { id: 'book', label: locale.navTextbook },
            { id: 'labs', label: locale.navLabs },
            { id: 'standards', label: locale.navStandards },
            { id: 'classroom', label: locale.navTeacher },
            { id: 'flashcards', label: 'Flashcards' },
            { id: 'exams', label: locale.navExams },
            { id: 'certificates', label: 'Certificates' },
            { id: 'references', label: 'References' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id as TopSection);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                section === item.id ? 'bg-blue-50 text-blue-800' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {printNotice && !(section === 'book' && bookView === 'full-book') && (
        <div className="no-print bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-3">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3 text-sm text-amber-950">
            <span>{printNotice}</span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleDownloadPrintableHtml('page')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Printable Copy
              </button>
              <button
                type="button"
                onClick={() => setPrintNotice(null)}
                className="p-1 text-amber-800 hover:text-amber-950 cursor-pointer"
                aria-label="Dismiss notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <main ref={mainRef} className="flex-1 print-block">
        {section === 'labs' && <InteractiveLabsView />}
        {section === 'standards' && <StandardsView onOpenModule={openBookPage} />}
        {section === 'flashcards' && <FlashcardsAndPlacement onOpenModule={openBookPage} />}
        {section === 'classroom' && (
          <TeacherDashboardView
            role={role}
            readModulesCount={completedModulesCount}
            onOpenCertificates={() => { setSection('certificates'); window.scrollTo({ top: 0 }); }}
            onClearAllData={handleClearAllData}
          />
        )}
        {section === 'timetable' && <TimetableView />}
        {section === 'projects' && <PortfolioView />}
        {section === 'exams' && <AssessmentExamView />}
        {section === 'certificates' && <CertificatesView readModulesCount={completedModulesCount} />}
        {section === 'references' && <ReferenceView />}

        {section === 'book' && (
          <div className="max-w-[1440px] mx-auto flex items-start relative print-block">
            {/* Sidebar TOC */}
            <aside
              className={`no-print ${
                sidebarOpen ? 'block fixed inset-x-0 top-16 bottom-0 z-20 bg-white overflow-y-auto p-4' : 'hidden'
              } lg:block lg:sticky lg:top-16 lg:w-72 xl:w-80 lg:shrink-0 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto border-r border-slate-200 bg-white p-4`}
            >
              <div className="mb-3 pb-3 border-b border-slate-200 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">Table of Contents</span>
                <span className="text-emerald-700 font-semibold tabular-nums">
                  {completedModulesCount}/20 Read
                </span>
              </div>

              <div className="space-y-1 text-sm">
                <button
                  type="button"
                  onClick={() => openBookPage('front-matter')}
                  className={`w-full text-left px-3 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
                    bookView === 'front-matter'
                      ? 'bg-blue-50 text-blue-900'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Front Matter &amp; Overview
                </button>

                <div className="pt-3 pb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Core Curriculum (20 Modules)
                </div>

                {ALL_MODULES.map((m) => {
                  const isActive = bookView === m.id;
                  const isRead = !!readModules[m.id];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => openBookPage(m.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-start gap-2 cursor-pointer ${
                        isActive ? 'bg-blue-50 text-blue-950 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="tabular-nums text-xs text-slate-400 font-mono mt-0.5 shrink-0 w-5">
                        {String(m.number).padStart(2, '0')}
                      </span>
                      <span className="flex-1 leading-snug text-[13.5px]">{m.title}</span>
                      {isRead && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}

                <div className="pt-3 pb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  Supplementary &amp; Back Matter
                </div>
                <button
                  type="button"
                  onClick={() => openBookPage('advanced-skills')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-[13.5px] transition-colors cursor-pointer ${
                    bookView === 'advanced-skills'
                      ? 'bg-blue-50 text-blue-950 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Additional Advanced Skills (10)
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('timetable'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  42-Week Teaching Timetable
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('projects'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Practical Project Portfolio (14)
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('exams'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Assessment &amp; Final Exam
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('certificates'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Teaching Guide &amp; Certificates
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('flashcards'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-blue-800 font-medium hover:bg-blue-50/60 cursor-pointer"
                >
                  Flashcards &amp; Placement Check
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('labs'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Interactive Practice Labs
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('standards'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Global Standards Matrix
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('classroom'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Classroom Gradebook
                </button>
                <button
                  type="button"
                  onClick={() => { setSection('references'); setSidebarOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-[13.5px] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Glossary, References &amp; Index
                </button>
                <div className="pt-3 mt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => openBookPage('full-book')}
                    className={`w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      bookView === 'full-book'
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 hover:bg-blue-50 text-blue-900 border border-slate-200'
                    }`}
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print / Read Full Textbook
                  </button>
                </div>
              </div>
            </aside>

            {/* Primary Reading Stage */}
            <div className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8 sm:py-10 print-full-width">
              {/* FRONT MATTER */}
              {bookView === 'front-matter' && (
                <article className="max-w-4xl mx-auto space-y-10">
                  {/* Textbook Cover Hero */}
                  <section className="grid gap-8 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-6 space-y-4">
                      <div className="text-xs font-semibold text-blue-700">
                        Complete Digital Technology Textbook · Ages 10+
                      </div>
                      <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 text-balance leading-[1.08]">
                        Junior Computer Mastery Academy
                      </h1>
                      <p className="text-[15.5px] text-slate-600 leading-relaxed">
                        {BOOK_META.subtitle}
                      </p>
                      <div className="text-xs sm:text-sm text-slate-600 pt-1">
                        {BOOK_META.duration} · 3 Lessons/Week · {BOOK_META.approach}
                      </div>
                      <div className="pt-3 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => openBookPage('module-1')}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4" />
                          Start Module 1
                        </button>
                        <button
                          type="button"
                          onClick={() => { setSection('timetable'); window.scrollTo({ top: 0 }); }}
                          className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                        >
                          View 42-Week Timetable
                        </button>
                        <button
                          type="button"
                          onClick={() => openBookPage('full-book')}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-900 text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          Full Book Print View
                        </button>
                      </div>
                    </div>
                    <div className="lg:col-span-6">
                      <BookCoverGraphic />
                    </div>
                  </section>

                  {/* Quick Programme Specs Strip */}
                  <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-slate-200">
                    <div>
                      <div className="text-2xl font-display font-bold text-blue-800 tabular-nums">20</div>
                      <div className="text-xs text-slate-600 mt-0.5">Complete Teaching Modules</div>
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-emerald-700 tabular-nums">42</div>
                      <div className="text-xs text-slate-600 mt-0.5">Weeks · 126 Lesson Plans</div>
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-amber-700 tabular-nums">14</div>
                      <div className="text-xs text-slate-600 mt-0.5">Portfolio Projects + Rubrics</div>
                    </div>
                    <div>
                      <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">200</div>
                      <div className="text-xs text-slate-600 mt-0.5">Interactive Quiz Questions</div>
                    </div>
                  </section>

                  {/* 10 Front Matter Prose Pages */}
                  <section className="space-y-5">
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      Part One: Front Matter &amp; Book Overview
                    </h2>
                    <div className="grid gap-4 md:grid-cols-2">
                      {FRONT_MATTER_SECTIONS.map((fm) => (
                        <div key={fm.id} className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
                          <div className="text-xs font-semibold text-blue-700 mb-1">
                            Section {fm.number}
                          </div>
                          <h3 className="font-display text-base font-bold text-slate-900 mb-2">
                            {fm.title}
                          </h3>
                          <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                            {fm.body.map((p, i) => <p key={i}>{p}</p>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 21 Learning Objectives */}
                  <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6 print-avoid-break">
                    <h2 className="font-display text-xl font-bold text-emerald-950 mb-3">
                      11. Main Learning Objectives (21 Competencies)
                    </h2>
                    <ol className="grid gap-x-6 gap-y-2 sm:grid-cols-2 list-decimal pl-5 text-sm text-slate-800">
                      {LEARNING_OBJECTIVES_21.map((obj, i) => <li key={i}>{obj}</li>)}
                    </ol>
                  </section>

                  {/* Required Equipment & Software */}
                  <section className="space-y-3 print-break-before">
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      12. Required Teaching Equipment &amp; Software
                    </h2>
                    <p className="text-sm text-slate-600">
                      Free software and offline alternatives are clearly identified alongside paid licences such as Microsoft 365.
                    </p>
                    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left border-collapse">
                          <thead>
                            <tr className="bg-blue-700 text-white">
                              <th className="px-4 py-2.5 font-semibold">Item</th>
                              <th className="px-4 py-2.5 font-semibold">Type</th>
                              <th className="px-4 py-2.5 font-semibold">Licence / Cost</th>
                              <th className="px-4 py-2.5 font-semibold">Purpose &amp; Notes</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {EQUIPMENT_AND_SOFTWARE.map((e, i) => (
                              <tr key={e.item} className={i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                                <td className="px-4 py-2.5 font-semibold text-slate-900">{e.item}</td>
                                <td className="px-4 py-2.5 text-slate-600">{e.kind}</td>
                                <td className="px-4 py-2.5 text-blue-800 font-medium">{e.cost}</td>
                                <td className="px-4 py-2.5 text-slate-700">{e.purpose}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>

                  {/* Complete Table of Contents Cards */}
                  <section className="space-y-4">
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      13. Complete Curriculum Table of Contents (All 20 Modules)
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {ALL_MODULES.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => openBookPage(m.id)}
                          className="text-left rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/30 p-4 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-semibold text-blue-700">Module {m.number} · {m.duration}</span>
                            <span>{m.level}</span>
                          </div>
                          <div className="font-display text-base font-bold text-slate-900 mt-1">
                            {m.title}
                          </div>
                          <div className="text-xs text-slate-600 mt-1 line-clamp-1">
                            {m.chapters.map((c) => c.title).join(' · ')}
                          </div>
                        </button>
                      ))}
                    </div>
                  </section>

                  {/* Lists of Illustrations, Tables & Projects */}
                  <section className="grid gap-5 md:grid-cols-3 text-sm">
                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                      <h3 className="font-display text-sm font-bold text-slate-900 mb-2">14. List of Illustrations</h3>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {LIST_OF_ILLUSTRATIONS.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                      <h3 className="font-display text-sm font-bold text-slate-900 mb-2">15. List of Tables</h3>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {LIST_OF_TABLES.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white p-5">
                      <h3 className="font-display text-sm font-bold text-slate-900 mb-2">16. List of Practical Projects</h3>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {PORTFOLIO_PROJECTS.map((p) => (
                          <li key={p.id}>{p.id}. {p.title} ({p.moduleRef})</li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  {/* Item 17: Abbreviations & Computer Terminologies */}
                  <section className="rounded-xl border border-slate-200 bg-white p-6 print-avoid-break">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h2 className="font-display text-lg font-bold text-slate-900">
                        17. List of Abbreviations &amp; Key Computer Terminologies
                      </h2>
                      <button
                        type="button"
                        onClick={() => { setSection('references'); window.scrollTo({ top: 0 }); }}
                        className="no-print text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                      >
                        Open Full Glossary &amp; Index →
                      </button>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-700">
                      {ABBREVIATIONS.map(([abbr, meaning]) => (
                        <div key={abbr}>
                          <span className="font-mono font-bold text-blue-800">{abbr}</span> — {meaning}
                        </div>
                      ))}
                    </div>
                  </section>
                </article>
              )}

              {/* ADDITIONAL ADVANCED SKILLS */}
              {bookView === 'advanced-skills' && (
                <article className="max-w-4xl mx-auto space-y-8">
                  <div>
                    <div className="text-xs font-semibold text-blue-700 mb-1">
                      Part Three / Part Fourteen · Supplementary Mastery
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
                      Ten Additional Advanced Computer Skills
                    </h1>
                    <p className="mt-2.5 text-[15.5px] text-slate-600 leading-relaxed max-w-2xl">
                      Practical real-world habits—maintenance, troubleshooting, printing, PDFs, cloud storage, databases, robotics, photography, video editing, and research—explained in simple beginner-friendly language.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {ADVANCED_SKILLS.map((sk) => (
                      <section key={sk.number} className="rounded-xl border border-slate-200 bg-white p-6 print-avoid-break">
                        <div className="text-xs font-semibold text-blue-700 mb-1">
                          Skill {sk.number} of 10
                        </div>
                        <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
                          {sk.title}
                        </h2>
                        <p className="text-[15px] text-slate-700 leading-relaxed">{sk.explanation}</p>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
                          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5 text-slate-700">
                            <strong className="text-slate-900">Practical Example:</strong> {sk.example}
                          </div>
                          <div className="rounded-lg bg-emerald-50/80 border border-emerald-200 p-3.5 text-emerald-950">
                            <strong>Try This Activity:</strong> {sk.activity}
                          </div>
                        </div>
                      </section>
                    ))}
                  </div>
                </article>
              )}

              {/* MODULE READER */}
              {activeModule && renderModuleArticle(activeModule, false)}

              {/* FULL COMPLETE TEXTBOOK VIEW (PRINT ALL IN ONE GO) */}
              {bookView === 'full-book' && (
                <div className="space-y-8">
                  <div className="no-print max-w-4xl mx-auto rounded-xl border border-blue-200 bg-blue-50 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="max-w-xl">
                        <h2 className="font-display text-lg font-bold text-blue-950">
                          Complete Printable Textbook Edition
                        </h2>
                        <p className="text-sm text-blue-900 mt-0.5">
                          Contains Front Matter, all 20 Modules with printed MCQ answer keys, 10 Advanced Skills, 42-Week Timetable, 14 Projects, Final Exam, Certificates, Glossary, and Index.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => handlePrint('full')}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
                        >
                          <Printer className="w-4 h-4" />
                          Print Complete Textbook
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadPrintableHtml('full')}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-blue-300 bg-white hover:bg-blue-100/60 text-blue-900 text-sm font-semibold cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          Download Printable Copy
                        </button>
                        <button
                          type="button"
                          onClick={() => openBookPage('front-matter')}
                          className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium cursor-pointer"
                        >
                          Back to Reader
                        </button>
                      </div>
                    </div>

                    {printNotice && (
                      <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950 flex items-start justify-between gap-3">
                        <span>{printNotice}</span>
                        <button
                          type="button"
                          onClick={() => setPrintNotice(null)}
                          className="text-amber-800 hover:text-amber-950 cursor-pointer shrink-0"
                          aria-label="Dismiss notice"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div ref={fullBookRef} className="space-y-12">
                    {/* Cover + Front Matter */}
                    <article className="max-w-4xl mx-auto space-y-10">
                    <section className="grid gap-8 lg:grid-cols-12 items-center">
                      <div className="lg:col-span-6 space-y-3">
                        <div className="text-xs font-semibold text-blue-700">
                          Complete Digital Technology Textbook · {printEdition === 'student' ? 'Student Workbook Edition' : 'Teacher Answer Edition'} · Ages 10+
                        </div>
                        <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900">
                          Junior Computer Mastery Academy
                        </h1>
                        <p className="text-sm text-slate-600 leading-relaxed">{BOOK_META.subtitle}</p>
                        <div className="text-xs text-slate-600">
                          {BOOK_META.duration} · 3 Lessons/Week · {BOOK_META.approach}
                        </div>
                      </div>
                      <div className="lg:col-span-6">
                        <BookCoverGraphic />
                      </div>
                    </section>
                    <section className="grid gap-4 md:grid-cols-2">
                      {FRONT_MATTER_SECTIONS.map((fm) => (
                        <div key={fm.id} className="rounded-xl border border-slate-200 bg-white p-4 print-avoid-break">
                          <div className="text-xs font-semibold text-blue-700 mb-1">Section {fm.number}</div>
                          <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">{fm.title}</h3>
                          <div className="space-y-1.5 text-sm text-slate-700">
                            {fm.body.map((p, i) => <p key={i}>{p}</p>)}
                          </div>
                        </div>
                      ))}
                    </section>
                    <section className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 print-avoid-break">
                      <h2 className="font-display text-lg font-bold text-emerald-950 mb-2">
                        Main Learning Objectives (21 Competencies)
                      </h2>
                      <ol className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 list-decimal pl-5 text-sm text-slate-800">
                        {LEARNING_OBJECTIVES_21.map((obj, i) => <li key={i}>{obj}</li>)}
                      </ol>
                    </section>
                    <section className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
                      <h2 className="font-display text-lg font-bold text-slate-900 mb-2">
                        Abbreviations &amp; Key Computer Terminologies
                      </h2>
                      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3 text-xs text-slate-700">
                        {ABBREVIATIONS.map(([abbr, meaning]) => (
                          <div key={abbr}>
                            <span className="font-mono font-bold text-blue-800">{abbr}</span> — {meaning}
                          </div>
                        ))}
                      </div>
                    </section>
                  </article>

                  {/* All 20 Modules */}
                  {ALL_MODULES.map((mod) => renderModuleArticle(mod, true))}

                  {/* Advanced Skills */}
                  <article className="max-w-4xl mx-auto space-y-6 print-break-before pt-8">
                    <h1 className="font-display text-3xl font-bold text-slate-900">
                      Ten Additional Advanced Computer Skills
                    </h1>
                    {ADVANCED_SKILLS.map((sk) => (
                      <section key={sk.number} className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
                        <div className="text-xs font-semibold text-blue-700 mb-1">Skill {sk.number} of 10</div>
                        <h2 className="font-display text-lg font-bold text-slate-900 mb-1.5">{sk.title}</h2>
                        <p className="text-sm text-slate-700">{sk.explanation}</p>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs">
                          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-slate-700">
                            <strong>Example:</strong> {sk.example}
                          </div>
                          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-emerald-950">
                            <strong>Activity:</strong> {sk.activity}
                          </div>
                        </div>
                      </section>
                    ))}
                  </article>

                  {/* Back Matter Sections */}
                  <div className="print-break-before"><StandardsView /></div>
                  <div className="print-break-before"><TimetableView /></div>
                  <div className="print-break-before"><PortfolioView /></div>
                  <div className="print-break-before"><AssessmentExamView /></div>
                  <div className="print-break-before"><CertificatesView readModulesCount={completedModulesCount} /></div>
                  <div className="print-break-before"><ReferenceView /></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            Junior Computer Mastery Academy · Complete 20-Module, 42-Week Digital Technology Textbook
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => setSection('standards')} className="hover:text-blue-700 cursor-pointer">
              Standards Matrix
            </button>
            <button type="button" onClick={() => setSection('flashcards')} className="hover:text-blue-700 cursor-pointer">
              Flashcards &amp; Placement
            </button>
            <button type="button" onClick={() => setSection('timetable')} className="hover:text-blue-700 cursor-pointer">
              42-Week Timetable
            </button>
            <button type="button" onClick={() => setSection('projects')} className="hover:text-blue-700 cursor-pointer">
              Projects (14)
            </button>
            <button type="button" onClick={() => setSection('references')} className="hover:text-blue-700 cursor-pointer">
              Glossary &amp; References
            </button>
            <button type="button" onClick={() => setSection('certificates')} className="hover:text-blue-700 cursor-pointer">
              Certificates
            </button>
          </div>
        </div>
      </footer>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        modules={ALL_MODULES}
        placeholder={locale.searchPlaceholder}
        onSelect={handleSearchSelect}
      />
      <OfflineIndicator />
    </div>
  );
}
