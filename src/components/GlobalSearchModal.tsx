import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Code2, Compass, FolderKanban, GraduationCap, Search, X } from 'lucide-react';
import { ModuleData } from '../types/textbook';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ABBREVIATIONS, GLOSSARY, WORD_SHORTCUTS, GENERAL_SHORTCUTS } from '../data/referencesData';

export interface SearchHit {
  id: string;
  category: 'Module' | 'Chapter' | 'Project' | 'Glossary' | 'Shortcut' | 'Abbreviation';
  title: string;
  subtitle: string;
  target: { type: 'module'; moduleId: string } | { type: 'section'; section: string };
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  modules: ModuleData[];
  placeholder: string;
  onSelect: (hit: SearchHit) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  modules,
  placeholder,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const index = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];
    modules.forEach((m) => {
      items.push({
        id: `m-${m.id}`,
        category: 'Module',
        title: `Module ${m.number}: ${m.title}`,
        subtitle: `${m.duration} · ${m.level} · ${m.introduction.slice(0, 85)}…`,
        target: { type: 'module', moduleId: m.id },
      });
      m.chapters.forEach((ch) => {
        items.push({
          id: `ch-${ch.id}`,
          category: 'Chapter',
          title: `${ch.title}`,
          subtitle: `Module ${m.number} (${m.title}) · ${ch.number}`,
          target: { type: 'module', moduleId: m.id },
        });
      });
    });

    PORTFOLIO_PROJECTS.forEach((p) => {
      items.push({
        id: `proj-${p.id}`,
        category: 'Project',
        title: `Project ${p.id}: ${p.title}`,
        subtitle: `${p.moduleRef} · ${p.tools.join(', ')} · ${p.objectives.join(' ').slice(0, 80)}`,
        target: { type: 'section', section: 'projects' },
      });
    });

    GLOSSARY.forEach((g) => {
      items.push({
        id: `gl-${g.term}`,
        category: 'Glossary',
        title: g.term,
        subtitle: g.definition,
        target: { type: 'section', section: 'references' },
      });
    });

    [...GENERAL_SHORTCUTS, ...WORD_SHORTCUTS].forEach(([key, desc]) => {
      items.push({
        id: `sc-${key}-${desc}`,
        category: 'Shortcut',
        title: `${key} — ${desc}`,
        subtitle: 'Keyboard Shortcut Quick Reference',
        target: { type: 'section', section: 'references' },
      });
    });

    ABBREVIATIONS.forEach(([abbr, meaning]) => {
      items.push({
        id: `ab-${abbr}`,
        category: 'Abbreviation',
        title: `${abbr} — ${meaning}`,
        subtitle: 'Computer Terminology & Abbreviation',
        target: { type: 'section', section: 'references' },
      });
    });

    return items;
  }, [modules]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 28);
  }, [index, query]);

  if (!open) return null;

  const iconFor = (cat: SearchHit['category']) => {
    switch (cat) {
      case 'Module':
      case 'Chapter':
        return <BookOpen className="w-4 h-4 text-blue-600 shrink-0" />;
      case 'Project':
        return <FolderKanban className="w-4 h-4 text-emerald-600 shrink-0" />;
      case 'Shortcut':
        return <Code2 className="w-4 h-4 text-amber-600 shrink-0" />;
      case 'Abbreviation':
        return <Compass className="w-4 h-4 text-slate-600 shrink-0" />;
      default:
        return <GraduationCap className="w-4 h-4 text-teal-600 shrink-0" />;
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 backdrop-blur-xs pt-16 sm:pt-24 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global textbook search"
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              No matching topics found for &ldquo;{query}&rdquo;. Try searching &ldquo;Python&rdquo;, &ldquo;Excel&rdquo;, &ldquo;Ctrl+C&rdquo;, or &ldquo;CPU&rdquo;.
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => {
                  onSelect(hit);
                  onClose();
                }}
                className="w-full text-left px-4 py-3 hover:bg-blue-50/70 transition-colors flex items-start gap-3 cursor-pointer"
              >
                <div className="mt-0.5">{iconFor(hit.category)}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm text-slate-900 truncate">{hit.title}</span>
                    <span className="text-[11px] font-medium text-slate-500 shrink-0">{hit.category}</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">{hit.subtitle}</p>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <span>{index.length} searchable entries across modules, projects, shortcuts &amp; glossary</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
