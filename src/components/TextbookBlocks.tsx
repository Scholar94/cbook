import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  Copy,
  Eye,
  HeartHandshake,
  HelpCircle,
  Lightbulb,
  PenTool,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { CalloutVariant, ContentBlock } from '../types/textbook';
import { TextbookDiagram } from './Diagrams';

const CALLOUT_STYLES: Record<
  CalloutVariant,
  { bg: string; border: string; titleColor: string; label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  'did-you-know': {
    bg: 'bg-amber-50/90',
    border: 'border-amber-200',
    titleColor: 'text-amber-900',
    label: 'Did You Know?',
    icon: Lightbulb,
  },
  vocabulary: {
    bg: 'bg-blue-50/80',
    border: 'border-blue-200',
    titleColor: 'text-blue-900',
    label: 'Computer Vocabulary',
    icon: BookOpen,
  },
  think: {
    bg: 'bg-indigo-50/80',
    border: 'border-indigo-200',
    titleColor: 'text-indigo-900',
    label: 'Think About It',
    icon: HelpCircle,
  },
  practise: {
    bg: 'bg-emerald-50/80',
    border: 'border-emerald-200',
    titleColor: 'text-emerald-900',
    label: 'Let Us Practise',
    icon: PenTool,
  },
  challenge: {
    bg: 'bg-sky-50/80',
    border: 'border-sky-200',
    titleColor: 'text-sky-900',
    label: 'Challenge Yourself',
    icon: Target,
  },
  mistake: {
    bg: 'bg-orange-50/80',
    border: 'border-orange-200',
    titleColor: 'text-orange-900',
    label: 'Common Mistakes',
    icon: AlertTriangle,
  },
  'real-life': {
    bg: 'bg-teal-50/80',
    border: 'border-teal-200',
    titleColor: 'text-teal-900',
    label: 'Real-Life Application',
    icon: Sparkles,
  },
  revision: {
    bg: 'bg-slate-100/90',
    border: 'border-slate-300',
    titleColor: 'text-slate-900',
    label: 'Revision Corner',
    icon: RefreshCw,
  },
  project: {
    bg: 'bg-blue-50/90',
    border: 'border-blue-300',
    titleColor: 'text-blue-950',
    label: 'Project Corner',
    icon: Wrench,
  },
  guidance: {
    bg: 'bg-emerald-50/70',
    border: 'border-emerald-200',
    titleColor: 'text-emerald-950',
    label: 'Parent & Teacher Guidance',
    icon: HeartHandshake,
  },
  warning: {
    bg: 'bg-red-50/90',
    border: 'border-red-200',
    titleColor: 'text-red-900',
    label: 'Important Safety Warning',
    icon: ShieldAlert,
  },
  note: {
    bg: 'bg-amber-50/60',
    border: 'border-amber-200',
    titleColor: 'text-amber-950',
    label: 'Important Note',
    icon: BookOpen,
  },
};

const CodeBlock: React.FC<{
  language: string;
  title?: string;
  code: string;
  explanation?: string[];
}> = ({ language, title, code, explanation }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-6 rounded-xl border border-slate-300 overflow-hidden bg-slate-950 print-avoid-break">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="text-xs font-medium text-slate-300 truncate">
          {title || 'Code Example'} <span className="text-slate-500">· {language.toUpperCase()}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 text-[13px] leading-relaxed font-mono text-slate-100 overflow-x-auto">
        <code>{code}</code>
      </pre>
      {explanation && explanation.length > 0 && (
        <div className="bg-slate-50 border-t border-slate-200 px-5 py-4">
          <div className="text-xs font-semibold text-slate-700 mb-2">Line-by-Line Explanation</div>
          <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
            {explanation.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const HtmlPreviewBox: React.FC<{ title: string; html: string; css?: string }> = ({ title, html, css }) => {
  const [showPreview, setShowPreview] = useState(true);
  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:16px;margin:0;color:#0f172a;}${css || ''}</style></head><body>${html}</body></html>`;

  return (
    <div className="my-6 rounded-xl border border-blue-200 overflow-hidden bg-white print-avoid-break">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-blue-50 border-b border-blue-200">
        <span className="text-xs font-semibold text-blue-900">{title}</span>
        <button
          type="button"
          onClick={() => setShowPreview((v) => !v)}
          className="no-print inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-900 cursor-pointer whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          {showPreview ? 'Hide Preview' : 'Show Live Output'}
        </button>
      </div>
      {showPreview && (
        <iframe
          title={title}
          sandbox=""
          srcDoc={srcDoc}
          className="w-full h-56 border-0 bg-white"
        />
      )}
    </div>
  );
};

export const ContentBlockRenderer: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return <p className="text-[15.5px] leading-[1.72] text-slate-700 my-3.5 max-w-[72ch]">{block.text}</p>;

    case 'subheading':
      return (
        <h4 className="font-display text-lg font-semibold text-slate-900 mt-7 mb-2.5 text-balance">
          {block.text}
        </h4>
      );

    case 'list':
      return block.ordered ? (
        <ol className="my-3.5 space-y-2 pl-6 list-decimal text-[15px] leading-relaxed text-slate-700 max-w-[72ch]">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      ) : (
        <ul className="my-3.5 space-y-2 pl-6 list-disc text-[15px] leading-relaxed text-slate-700 max-w-[72ch]">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );

    case 'steps':
      return (
        <div className="my-5 rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
          {block.title && (
            <div className="font-display text-sm font-semibold text-blue-800 mb-3.5">{block.title}</div>
          )}
          <ol className="space-y-3">
            {block.items.map((s, idx) => (
              <li key={idx} className="flex gap-3 text-[15px] leading-relaxed">
                <span className="w-6 h-6 rounded-full bg-blue-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <div>
                  <div className="text-slate-800">{s.step}</div>
                  {s.result && (
                    <div className="text-xs sm:text-sm text-emerald-700 mt-1">
                      <span className="font-semibold">What you should see:</span> {s.result}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case 'vocab':
      return (
        <div className="my-5 rounded-xl border border-blue-200 bg-blue-50/60 p-5 print-avoid-break">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-900 mb-3">
            <BookOpen className="w-4 h-4 text-blue-700" />
            <span>Computer Vocabulary</span>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">
            {block.terms.map((v, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-blue-100 px-3.5 py-2.5">
                <dt className="font-semibold text-sm text-blue-900">{v.term}</dt>
                <dd className="text-sm text-slate-700 mt-0.5 leading-snug">{v.meaning}</dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case 'callout': {
      const style = CALLOUT_STYLES[block.variant];
      const Icon = style.icon;
      return (
        <div className={`my-5 rounded-xl border ${style.border} ${style.bg} p-5 print-avoid-break`}>
          <div className={`flex items-center gap-2 text-sm font-semibold ${style.titleColor} mb-2`}>
            <Icon className="w-4 h-4 shrink-0" />
            <span>{block.title || style.label}</span>
          </div>
          <ul className="space-y-1.5 text-[14.5px] leading-relaxed text-slate-800 list-disc pl-5">
            {block.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      );
    }

    case 'table':
      return (
        <div className="my-6 rounded-xl border border-slate-200 overflow-hidden bg-white print-avoid-break">
          {block.caption && (
            <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              {block.caption}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-blue-700 text-white">
                  {block.headers.map((h, i) => (
                    <th key={i} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {block.rows.map((row, ri) => (
                  <tr key={ri} className={ri % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-2.5 text-slate-700 align-top tabular-nums">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'code':
      return (
        <CodeBlock
          language={block.language}
          title={block.title}
          code={block.code}
          explanation={block.explanation}
        />
      );

    case 'diagram':
      return <TextbookDiagram id={block.id} caption={block.caption} label={block.label} />;

    case 'html-preview':
      return <HtmlPreviewBox title={block.title} html={block.html} css={block.css} />;

    default:
      return null;
  }
};
