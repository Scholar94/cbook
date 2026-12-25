import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  ABBREVIATIONS,
  FREE_RESOURCES,
  GLOSSARY,
  INDEX_ENTRIES,
} from '../data/referencesData';

export const ReferenceView: React.FC = () => {
  const [termFilter, setTermFilter] = useState('');

  const filteredGlossary = useMemo(() => {
    const q = termFilter.trim().toLowerCase();
    return GLOSSARY.filter(
      (g) => !q || g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    );
  }, [termFilter]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Part Fourteen / Part Nineteen · Reference Library &amp; Index
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Quick References, Glossary, Checklists &amp; Index
        </h1>
        <p className="mt-2 text-[15.5px] text-slate-600 max-w-2xl">
          Your desk-side cheat sheets covering shortcuts, Excel formulas, HTML/CSS/Python/Scratch syntax, safety checklists, free resources, self-assessment forms, abbreviations, glossary, and index.
        </p>
      </div>

      {/* Comprehensive Revision Notes */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 print-avoid-break">
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
          Comprehensive Revision Notes (Modules 1–20)
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs text-slate-700 leading-relaxed">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M1 Intro:</strong> Data → Process → Info → Storage; 5 generations; 7 types; healthy breaks.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M2 Hardware:</strong> Input, Output, CPU/GPU, HDD/SSD, RAM (volatile) vs storage, 5 ports.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M3 Software:</strong> System (OS, utilities, drivers) vs Application software (9 key apps).</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M4 Operations:</strong> Mouse clicks, touchpad gestures, 14 keys, 16 Windows shortcuts.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M5 Windows:</strong> Safe Shut down, Desktop, Start, Taskbar, Recycle Bin, Settings, Wi-Fi.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M6 Files:</strong> Create/copy/move/restore, 12 extensions, safe USB eject, cloud storage.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M7 Typing:</strong> Home Row ASDF JKL;, F/J bumps, posture, WPM targets, accuracy first.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M8 Paint:</strong> Pencil, brush, fill closed gaps, shapes, text, crop, resize, export PNG.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M9 Word:</strong> Formatting, tables, Wrap Text, headers/footers, page numbers, PDF export.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M10 Excel:</strong> Workbook/cells, =SUM, =AVERAGE, =MAX, =MIN, =COUNT, %, Bar &amp; Pie charts.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M11 PowerPoint:</strong> Clean layouts, themes, transitions vs animations, F5 oral delivery.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M12 Internet:</strong> Internet vs WWW, URLs/https, browsers, search engines, verify facts.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M13 Email:</strong> Supervised account, username@domain, Inbox/Sent/Drafts, attachments, etiquette.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M14 Safety:</strong> Strong passwords, phishing, malware, cyberbullying, footprints, 8 safety rules.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M15 Design:</strong> 2 fonts, 3 colours, contrast, alignment, spacing, layers, Canva/Photopea.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M16 Networks:</strong> LAN vs WAN, Router vs Modem, Ethernet, Wi-Fi, Bluetooth sharing.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M17 Scratch:</strong> Algorithms, sprites, loops, if/else, variables, random quiz &amp; debugging.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M18 HTML/CSS:</strong> Semantic tags, tables, forms, box model, external style.css personal site.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M19 Python:</strong> Variables, int(input()), %, if/elif/else, loops, def functions, maths exam.</div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3"><strong className="text-blue-900">M20 AI:</strong> ML, robotics, real-world sectors, limits, verify facts, 6 AI safety rules.</div>
        </div>
      </section>

      {/* Quick Cheat-Sheet Grid */}
      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-blue-900 mb-2">Word &amp; General Shortcuts</h2>
          <ul className="space-y-1 text-sm text-slate-700 font-mono">
            <li>Ctrl+C / V / X — Copy / Paste / Cut</li>
            <li>Ctrl+Z / Y — Undo / Redo</li>
            <li>Ctrl+S / P / A — Save / Print / Select All</li>
            <li>Ctrl+B / I / U — Bold / Italic / Underline</li>
            <li>Ctrl+E / L / R — Centre / Left / Right align</li>
            <li>Win+E / D / L — Explorer / Desktop / Lock</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-emerald-900 mb-2">Excel Formula Reference</h2>
          <ul className="space-y-1 text-sm text-slate-700 font-mono">
            <li>=SUM(B2:D2) — Adds values</li>
            <li>=AVERAGE(B2:D2) — Calculates mean</li>
            <li>=MAX(E2:E10) — Highest value</li>
            <li>=MIN(E2:E10) — Lowest value</li>
            <li>=COUNT(A2:A10) — Counts numeric cells</li>
            <li>=(E2/300)*100 — Percentage out of 300</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-orange-900 mb-2">PowerPoint Reference</h2>
          <ul className="space-y-1 text-sm text-slate-700 font-mono">
            <li>F5 — Present from Slide 1</li>
            <li>Shift+F5 — Present current slide</li>
            <li>Esc — Exit Presentation Mode</li>
            <li>Ctrl+M — Insert new slide</li>
            <li>Ctrl+D — Duplicate selected slide</li>
            <li>Transition ≠ Animation (slide vs item)</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-indigo-900 mb-2">HTML &amp; CSS Quick Reference</h2>
          <ul className="space-y-1 text-sm text-slate-700 font-mono">
            <li>&lt;h1&gt;..&lt;h6&gt;, &lt;p&gt;, &lt;a href&gt;, &lt;img src alt&gt;</li>
            <li>&lt;ul&gt;&lt;li&gt; · &lt;table&gt;&lt;tr&gt;&lt;td&gt; · &lt;div&gt; · &lt;form&gt;</li>
            <li>color · background-color · font-family</li>
            <li>font-size · text-align · border</li>
            <li>margin (outer) · padding (inner)</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 md:col-span-2 lg:col-span-2">
          <h2 className="font-display text-base font-bold text-amber-900 mb-2">Python &amp; Scratch Reference</h2>
          <ul className="grid gap-1 sm:grid-cols-2 text-sm text-slate-700 font-mono">
            <li>print("Hi") · name = input("Name: ")</li>
            <li>age = int(input("Age: ")) · % modulus</li>
            <li>if / elif / else: (4-space indent!)</li>
            <li>for i in range(1, 6): · while / def</li>
            <li>Scratch Events: green flag, key press</li>
            <li>Scratch Data: Variables &amp; random ops</li>
          </ul>
        </div>
      </section>

      {/* Hardware & Software Reference Charts */}
      <section className="grid gap-5 md:grid-cols-2 print-avoid-break">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-2.5 bg-blue-700 text-white text-sm font-semibold">Computer Hardware Reference Chart</div>
          <table className="w-full text-xs sm:text-sm text-left">
            <tbody className="divide-y divide-slate-200">
              <tr><td className="px-4 py-2 font-semibold">Input</td><td className="px-4 py-2 text-slate-700">Keyboard, Mouse, Scanner, Mic, Webcam, Joystick, Touchscreen</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Output</td><td className="px-4 py-2 text-slate-700">Monitor, Printer, Speakers, Headphones, Projector</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Processing</td><td className="px-4 py-2 text-slate-700">CPU, Motherboard, Processor, GPU</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Memory</td><td className="px-4 py-2 text-slate-700">RAM (temporary), ROM (permanent start-up)</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Storage</td><td className="px-4 py-2 text-slate-700">SSD, HDD, USB Flash Drive, SD Card, Optical Disc</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Ports</td><td className="px-4 py-2 text-slate-700">USB, HDMI, Audio (3.5mm), Ethernet, Charging</td></tr>
            </tbody>
          </table>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 py-2.5 bg-emerald-700 text-white text-sm font-semibold">Software Reference Chart</div>
          <table className="w-full text-xs sm:text-sm text-left">
            <tbody className="divide-y divide-slate-200">
              <tr><td className="px-4 py-2 font-semibold">Operating System</td><td className="px-4 py-2 text-slate-700">Windows (manages desktop, files, Wi-Fi, apps)</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Office Suite</td><td className="px-4 py-2 text-slate-700">Word (.docx), Excel (.xlsx), PowerPoint (.pptx)</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Design &amp; Media</td><td className="px-4 py-2 text-slate-700">Paint, Canva (freemium), Photopea, VLC Media Player</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Web &amp; Utilities</td><td className="px-4 py-2 text-slate-700">Google Chrome, Edge, Calculator, Antivirus, Drivers</td></tr>
              <tr><td className="px-4 py-2 font-semibold">Programming</td><td className="px-4 py-2 text-slate-700">Scratch (.sb3), VS Code (.html/.css), Python (.py)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Checklists & Assessment Forms */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-red-200 bg-red-50/60 p-5">
          <h2 className="font-display text-base font-bold text-red-950 mb-2">Internet Safety Checklist</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
            <li>Keep passwords, home address, and school details private.</li>
            <li>Ask an adult before downloading files or joining websites.</li>
            <li>Close pop-ups and suspicious links without clicking.</li>
            <li>Never meet online strangers or reply to cyberbullying alone.</li>
            <li>Fact-check AI answers and never cheat with copied text.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
          <h2 className="font-display text-base font-bold text-emerald-950 mb-2">Computer Maintenance Checklist</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-800">
            <li>Shut down properly via Start → Power → Shut down.</li>
            <li>Keep drinks and food away from the keyboard.</li>
            <li>Wipe screen gently with a dry soft cloth (when OFF).</li>
            <li>Eject USB flash drives safely before unplugging.</li>
            <li>Back up finished schoolwork inside MY COMPUTER SCHOOL / Cloud.</li>
          </ul>
        </div>
      </section>

      {/* Printable Self / Teacher / Parent Progress Template */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 print-avoid-break">
        <h2 className="font-display text-lg font-bold text-slate-900 mb-3">
          Student Self-Assessment, Teacher Review &amp; Parent Progress Template
        </h2>
        <div className="grid gap-4 sm:grid-cols-3 text-sm text-slate-700">
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="font-semibold text-blue-900 mb-1.5">Student Self-Check</div>
            <p className="text-xs leading-relaxed">My strongest module: ________________</p>
            <p className="text-xs leading-relaxed mt-2">Topic I want to practise more: ________________</p>
            <p className="text-xs leading-relaxed mt-2">Best WPM score achieved: ______ WPM</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="font-semibold text-emerald-900 mb-1.5">Teacher Evaluation</div>
            <p className="text-xs leading-relaxed">Practical (30%): ____ · Participation (10%): ____</p>
            <p className="text-xs leading-relaxed mt-2">Tests (20%): ____ · Final Exam (30%): ____</p>
            <p className="text-xs leading-relaxed mt-2">Final Grade (A–F): ______</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <div className="font-semibold text-amber-900 mb-1.5">Parent Progress Sign-Off</div>
            <p className="text-xs leading-relaxed">Home practice habits: ☐ Excellent ☐ Good ☐ Fair</p>
            <p className="text-xs leading-relaxed mt-2">Safe online use confirmed: ☐ Yes</p>
            <p className="text-xs leading-relaxed mt-2">Signature &amp; Date: ________________</p>
          </div>
        </div>
      </section>

      {/* Recommended Free Resources */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
          Recommended Free Educational Resources
        </h2>
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-blue-700 text-white">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Platform</th>
                <th className="px-4 py-2.5 font-semibold">Website</th>
                <th className="px-4 py-2.5 font-semibold">What It Offers</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {FREE_RESOURCES.map((r, i) => (
                <tr key={r.name} className={i % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{r.name}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-blue-700">{r.url}</td>
                  <td className="px-4 py-2.5 text-slate-700">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Abbreviations */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
          Computer Abbreviations &amp; Meanings
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {ABBREVIATIONS.map(([abbr, meaning]) => (
            <div key={abbr} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm">
              <span className="font-mono font-bold text-blue-800">{abbr}</span>
              <span className="text-slate-600"> — {meaning}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable Glossary */}
      <section className="print-break-before">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            General Computer Studies Glossary
          </h2>
          <div className="no-print relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={termFilter}
              onChange={(e) => setTermFilter(e.target.value)}
              placeholder="Search glossary terms..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          {filteredGlossary.map((g) => (
            <div key={g.term} className="rounded-lg border border-slate-200 bg-white p-4">
              <dt className="font-semibold text-sm text-blue-900">{g.term}</dt>
              <dd className="text-sm text-slate-700 mt-1 leading-snug">{g.definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Alphabetical Index */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
          Subject Index
        </h2>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <ul className="grid gap-2 sm:grid-cols-2 text-sm">
            {INDEX_ENTRIES.map((idx) => (
              <li key={idx.topic} className="flex items-baseline justify-between gap-3 border-b border-slate-100 pb-1.5">
                <span className="text-slate-800">{idx.topic}</span>
                <span className="text-xs font-medium text-blue-700 whitespace-nowrap shrink-0">{idx.ref}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};
