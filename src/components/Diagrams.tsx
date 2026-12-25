import React from 'react';
import { DiagramId } from '../types/textbook';

interface DiagramProps {
  id: DiagramId;
  caption: string;
  label?: string;
}

export const BookCoverGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 640 420"
    className={`w-full h-auto ${className}`}
    role="img"
    aria-label="Illustrated cover graphic showing a laptop, code blocks, spreadsheet chart, and learning modules"
  >
    <defs>
      <linearGradient id="coverSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E3A8A" />
        <stop offset="65%" stopColor="#1D4ED8" />
        <stop offset="100%" stopColor="#0F766E" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="640" height="420" rx="18" fill="url(#coverSky)" />
    {/* Subtle educational grid */}
    <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
      {[80, 160, 240, 320, 400, 480, 560].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="420" />
      ))}
      {[70, 140, 210, 280, 350].map((y) => (
        <line key={y} x1="0" y1={y} x2="640" y2={y} />
      ))}
    </g>

    {/* Accent geometric circles */}
    <circle cx="545" cy="78" r="56" fill="#FACC15" fillOpacity="0.22" />
    <circle cx="545" cy="78" r="28" fill="#FACC15" />
    <circle cx="88" cy="340" r="46" fill="#34D399" fillOpacity="0.24" />
    <circle cx="96" cy="92" r="14" fill="#34D399" fillOpacity="0.7" />

    {/* Laptop screen */}
    <rect x="145" y="102" width="350" height="222" rx="14" fill="#0F172A" stroke="#E2E8F0" strokeWidth="4" />
    <rect x="161" y="118" width="318" height="190" rx="6" fill="#F8FAFC" />

    {/* Screen top bar */}
    <rect x="161" y="118" width="318" height="24" rx="4" fill="#E2E8F0" />
    <circle cx="177" cy="130" r="4" fill="#EF4444" />
    <circle cx="191" cy="130" r="4" fill="#F59E0B" />
    <circle cx="205" cy="130" r="4" fill="#10B981" />
    <text x="224" y="134" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#334155">
      academy-workspace.html
    </text>

    {/* Left card: code snippet */}
    <rect x="176" y="156" width="142" height="82" rx="8" fill="#0F172A" />
    <text x="188" y="177" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#FACC15">
      name = "John"
    </text>
    <text x="188" y="196" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#34D399">
      print("Welcome",
    </text>
    <text x="198" y="212" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#34D399">
      name)
    </text>
    <text x="188" y="229" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#94A3B8">
      &lt;h1&gt;Hello Web!&lt;/h1&gt;
    </text>

    {/* Right card: Excel chart bars */}
    <rect x="330" y="156" width="134" height="82" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <text x="342" y="174" fontSize="10" fontWeight="600" fill="#1E293B">
      Exam Scores
    </text>
    <rect x="346" y="198" width="20" height="28" rx="3" fill="#2563EB" />
    <rect x="374" y="184" width="20" height="42" rx="3" fill="#10B981" />
    <rect x="402" y="206" width="20" height="20" rx="3" fill="#F59E0B" />
    <rect x="430" y="190" width="20" height="36" rx="3" fill="#0EA5E9" />

    {/* Bottom row: Scratch blocks inside screen */}
    <rect x="176" y="252" width="110" height="22" rx="6" fill="#F59E0B" />
    <text x="188" y="267" fontSize="10" fontWeight="600" fill="#FFFFFF">
      when green flag
    </text>
    <rect x="176" y="276" width="128" height="22" rx="6" fill="#2563EB" />
    <text x="188" y="291" fontSize="10" fontWeight="600" fill="#FFFFFF">
      move 10 steps
    </text>

    <rect x="330" y="252" width="134" height="46" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.5" />
    <text x="344" y="272" fontSize="10" fontWeight="700" fill="#065F46">
      AI Safety Rule
    </text>
    <text x="344" y="287" fontSize="9.5" fill="#047857">
      Always verify facts
    </text>

    {/* Laptop base */}
    <path d="M98 324 H542 L522 350 H118 Z" fill="#E2E8F0" />
    <rect x="276" y="324" width="88" height="7" rx="3" fill="#94A3B8" />
    <text x="320" y="388" textAnchor="middle" fontSize="12" fontWeight="600" fill="#E2E8F0" letterSpacing="1.6">
      20 MODULES · 42 WEEKS · AGES 10+
    </text>
  </svg>
);

export const TextbookDiagram: React.FC<DiagramProps> = ({ id, caption, label }) => {
  return (
    <figure className="my-7 rounded-xl border border-slate-200 bg-white overflow-hidden print-avoid-break">
      <div className="p-4 sm:p-6 bg-slate-50/70 flex justify-center overflow-x-auto">
        {renderDiagramSvg(id)}
      </div>
      <figcaption className="px-5 py-3 text-xs sm:text-sm text-slate-600 border-t border-slate-200 bg-white flex flex-wrap items-center gap-x-2">
        {label && <span className="font-semibold text-blue-700">{label}:</span>}
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
};

function renderDiagramSvg(id: DiagramId): React.ReactNode {
  switch (id) {
    case 'ipo-cycle':
      return (
        <svg viewBox="0 0 720 190" className="w-full max-w-2xl h-auto" role="img" aria-label="Input Process Output Storage cycle diagram">
          <defs>
            <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#1D4ED8" />
            </marker>
          </defs>
          {/* Input */}
          <rect x="20" y="35" width="140" height="90" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="90" y="68" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A">1. INPUT</text>
          <text x="90" y="90" textAnchor="middle" fontSize="11.5" fill="#1E40AF">Raw Data</text>
          <text x="90" y="108" textAnchor="middle" fontSize="10.5" fill="#3B82F6">Keyboard, Mouse</text>

          <line x1="162" y1="80" x2="212" y2="80" stroke="#1D4ED8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />

          {/* Process */}
          <rect x="218" y="25" width="150" height="110" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="293" y="60" textAnchor="middle" fontSize="15" fontWeight="700" fill="#92400E">2. PROCESS</text>
          <text x="293" y="83" textAnchor="middle" fontSize="11.5" fill="#B45309">CPU calculates</text>
          <text x="293" y="101" textAnchor="middle" fontSize="10.5" fill="#B45309">&amp; organises data</text>
          <text x="293" y="120" textAnchor="middle" fontSize="10" fill="#78350F">Example: 12 + 8 = 20</text>

          <line x1="370" y1="80" x2="420" y2="80" stroke="#1D4ED8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />

          {/* Output */}
          <rect x="426" y="35" width="140" height="90" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <text x="496" y="68" textAnchor="middle" fontSize="15" fontWeight="700" fill="#065F46">3. OUTPUT</text>
          <text x="496" y="90" textAnchor="middle" fontSize="11.5" fill="#047857">Useful Information</text>
          <text x="496" y="108" textAnchor="middle" fontSize="10.5" fill="#059669">Monitor, Printer</text>

          <line x1="568" y1="80" x2="600" y2="80" stroke="#1D4ED8" strokeWidth="2.5" markerEnd="url(#arrowBlue)" />

          {/* Storage */}
          <rect x="604" y="35" width="102" height="90" rx="12" fill="#E0E7FF" stroke="#4338CA" strokeWidth="2" />
          <text x="655" y="68" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#312E81">4. STORE</text>
          <text x="655" y="90" textAnchor="middle" fontSize="11" fill="#3730A3">SSD, HDD,</text>
          <text x="655" y="107" textAnchor="middle" fontSize="11" fill="#3730A3">Flash Drive</text>

          {/* Return arrow from Storage to Process */}
          <path d="M655 127 L655 165 L293 165 L293 141" fill="none" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#arrowBlue)" />
          <text x="474" y="159" textAnchor="middle" fontSize="10.5" fill="#1E40AF">Saved data can be opened again later</text>
        </svg>
      );

    case 'desktop-hardware':
      return (
        <svg viewBox="0 0 700 280" className="w-full max-w-2xl h-auto" role="img" aria-label="Labelled diagram of a desktop computer system">
          {/* Monitor */}
          <rect x="170" y="30" width="230" height="145" rx="10" fill="#1E293B" />
          <rect x="182" y="42" width="206" height="121" rx="4" fill="#DBEAFE" />
          <text x="285" y="100" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E3A8A">MONITOR</text>
          <text x="285" y="120" textAnchor="middle" fontSize="11" fill="#1D4ED8">(Output Device)</text>
          <rect x="268" y="175" width="34" height="26" fill="#64748B" />
          <rect x="235" y="198" width="100" height="10" rx="5" fill="#475569" />

          {/* System Unit / Tower */}
          <rect x="440" y="30" width="110" height="215" rx="10" fill="#334155" />
          <rect x="456" y="48" width="78" height="14" rx="3" fill="#0F172A" />
          <circle cx="495" cy="88" r="10" fill="#10B981" />
          <rect x="462" y="116" width="66" height="8" rx="2" fill="#94A3B8" />
          <rect x="462" y="132" width="66" height="8" rx="2" fill="#94A3B8" />
          <text x="495" y="185" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F8FAFC">SYSTEM</text>
          <text x="495" y="201" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F8FAFC">UNIT</text>
          <text x="495" y="218" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">(CPU, RAM, SSD)</text>

          {/* Speakers */}
          <rect x="82" y="95" width="58" height="90" rx="8" fill="#475569" />
          <circle cx="111" cy="126" r="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="111" cy="160" r="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <text x="111" y="205" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Speakers</text>

          {/* Keyboard */}
          <rect x="165" y="218" width="215" height="44" rx="6" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
          <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <rect key={`r1-${i}`} x={175 + i * 19.5} y="226" width="15" height="10" rx="2" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <rect key={`r2-${i}`} x={182 + i * 21} y="242" width="16" height="10" rx="2" />
            ))}
          </g>
          <text x="272" y="276" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Keyboard (Input)</text>

          {/* Mouse */}
          <rect x="392" y="222" width="32" height="40" rx="14" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          <line x1="408" y1="222" x2="408" y2="239" stroke="#475569" strokeWidth="1.5" />
          <text x="408" y="276" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Mouse</text>

          {/* Printer */}
          <rect x="576" y="138" width="104" height="72" rx="8" fill="#64748B" />
          <rect x="594" y="114" width="68" height="30" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="594" y="190" width="68" height="24" rx="2" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="628" y="232" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Printer (Output)</text>
        </svg>
      );

    case 'computer-ports':
      return (
        <svg viewBox="0 0 700 170" className="w-full max-w-2xl h-auto" role="img" aria-label="Common laptop ports: USB, HDMI, Audio, Ethernet, Charging">
          <rect x="20" y="30" width="660" height="86" rx="14" fill="#1E293B" />
          {/* USB */}
          <rect x="60" y="58" width="58" height="26" rx="3" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
          <rect x="68" y="65" width="42" height="6" fill="#38BDF8" />
          <text x="89" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">USB Port</text>
          <text x="89" y="158" textAnchor="middle" fontSize="10" fill="#475569">Mouse &amp; Flash Drive</text>

          {/* HDMI */}
          <polygon points="190,56 266,56 266,76 254,88 202,88 190,76" fill="#0F172A" stroke="#FACC15" strokeWidth="2.5" />
          <rect x="204" y="68" width="48" height="6" fill="#FACC15" />
          <text x="228" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">HDMI Port</text>
          <text x="228" y="158" textAnchor="middle" fontSize="10" fill="#475569">TV &amp; Projector</text>

          {/* Audio */}
          <circle cx="355" cy="72" r="18" fill="#0F172A" stroke="#34D399" strokeWidth="2.5" />
          <circle cx="355" cy="72" r="9" fill="#020617" />
          <text x="355" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Audio Jack</text>
          <text x="355" y="158" textAnchor="middle" fontSize="10" fill="#475569">Headphones (3.5mm)</text>

          {/* Ethernet */}
          <rect x="448" y="52" width="54" height="38" rx="4" fill="#0F172A" stroke="#A78BFA" strokeWidth="2.5" />
          <rect x="462" y="48" width="26" height="8" fill="#0F172A" />
          <text x="475" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Ethernet</text>
          <text x="475" y="158" textAnchor="middle" fontSize="10" fill="#475569">Network Cable</text>

          {/* Charging */}
          <circle cx="600" cy="72" r="16" fill="#0F172A" stroke="#FB923C" strokeWidth="2.5" />
          <circle cx="600" cy="72" r="5" fill="#FB923C" />
          <text x="600" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Charging Port</text>
          <text x="600" y="158" textAnchor="middle" fontSize="10" fill="#475569">Power Adapter</text>
        </svg>
      );

    case 'computer-generations':
      return (
        <svg viewBox="0 0 720 155" className="w-full max-w-2xl h-auto" role="img" aria-label="Five generations of computers timeline">
          {[
            { x: 16, gen: '1st Gen', yr: '1940–1956', tech: 'Vacuum Tubes', bg: '#FEE2E2', bd: '#DC2626' },
            { x: 158, gen: '2nd Gen', yr: '1956–1963', tech: 'Transistors', bg: '#FEF3C7', bd: '#D97706' },
            { x: 300, gen: '3rd Gen', yr: '1964–1971', tech: 'Integrated Circuits', bg: '#DBEAFE', bd: '#2563EB' },
            { x: 442, gen: '4th Gen', yr: '1971–Present', tech: 'Microprocessors', bg: '#D1FAE5', bd: '#059669' },
            { x: 584, gen: '5th Gen', yr: 'Present–Future', tech: 'Artificial Intell.', bg: '#E0E7FF', bd: '#4338CA' },
          ].map((g) => (
            <g key={g.gen}>
              <rect x={g.x} y="24" width="122" height="106" rx="10" fill={g.bg} stroke={g.bd} strokeWidth="2" />
              <text x={g.x + 61} y="54" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A">{g.gen}</text>
              <text x={g.x + 61} y="75" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">{g.yr}</text>
              <text x={g.x + 61} y="102" textAnchor="middle" fontSize="10" fill="#1E293B">{g.tech}</text>
            </g>
          ))}
        </svg>
      );

    case 'mouse-guide':
      return (
        <svg viewBox="0 0 600 220" className="w-full max-w-xl h-auto" role="img" aria-label="Parts of a computer mouse">
          <path d="M235 120 C235 45, 365 45, 365 120 L365 160 C365 200, 235 200, 235 160 Z" fill="#F8FAFC" stroke="#1E293B" strokeWidth="3" />
          <line x1="235" y1="112" x2="365" y2="112" stroke="#1E293B" strokeWidth="2" />
          <line x1="300" y1="53" x2="300" y2="112" stroke="#1E293B" strokeWidth="2" />
          {/* Left button highlight */}
          <path d="M238 110 C240 62, 272 55, 298 54 L298 110 Z" fill="#DBEAFE" />
          {/* Right button highlight */}
          <path d="M302 54 C328 55, 360 62, 362 110 L302 110 Z" fill="#FEF3C7" />
          {/* Scroll wheel */}
          <rect x="291" y="68" width="18" height="32" rx="9" fill="#059669" />

          {/* Labels */}
          <line x1="255" y1="80" x2="170" y2="62" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="162" y="58" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#1E3A8A">Left Button</text>
          <text x="162" y="74" textAnchor="end" fontSize="10.5" fill="#475569">Select, Open, Drag</text>

          <line x1="345" y1="80" x2="430" y2="62" stroke="#D97706" strokeWidth="1.8" />
          <text x="438" y="58" textAnchor="start" fontSize="12.5" fontWeight="700" fill="#92400E">Right Button</text>
          <text x="438" y="74" textAnchor="start" fontSize="10.5" fill="#475569">Shortcut / Context Menu</text>

          <line x1="300" y1="68" x2="300" y2="28" stroke="#059669" strokeWidth="1.8" />
          <text x="300" y="21" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#065F46">Scroll Wheel (Up / Down)</text>

          <line x1="365" y1="158" x2="430" y2="158" stroke="#475569" strokeWidth="1.8" />
          <text x="438" y="155" textAnchor="start" fontSize="12.5" fontWeight="700" fill="#1E293B">Palm Rest / Body</text>
          <text x="438" y="171" textAnchor="start" fontSize="10.5" fill="#475569">Optical sensor underneath</text>
        </svg>
      );

    case 'keyboard-zones':
      return (
        <svg viewBox="0 0 720 200" className="w-full max-w-2xl h-auto" role="img" aria-label="Colour-coded keyboard zones">
          <rect x="14" y="16" width="692" height="145" rx="10" fill="#0F172A" />
          {/* Function keys */}
          <rect x="28" y="28" width="460" height="22" rx="4" fill="#FEF08A" />
          <text x="258" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#713F12">Function Keys (Esc, F1–F12)</text>
          {/* Alphabet & Number */}
          <rect x="28" y="58" width="415" height="62" rx="4" fill="#BFDBFE" />
          <text x="235" y="93" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">Numbers, Symbols &amp; Alphabet Keys (QWERTY)</text>
          {/* Enter / Backspace */}
          <rect x="448" y="58" width="40" height="62" rx="4" fill="#FCA5A5" />
          <text x="468" y="93" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7F1D1D">Enter</text>
          {/* Modifier + Spacebar */}
          <rect x="28" y="126" width="100" height="24" rx="4" fill="#C4B5FD" />
          <text x="78" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4C1D95">Ctrl / Win / Alt</text>
          <rect x="134" y="126" width="210" height="24" rx="4" fill="#A7F3D0" />
          <text x="239" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#064E3B">Spacebar</text>
          <rect x="350" y="126" width="138" height="24" rx="4" fill="#C4B5FD" />
          <text x="419" y="142" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4C1D95">Alt / Ctrl / Shift</text>
          {/* Navigation & Arrows */}
          <rect x="502" y="28" width="84" height="122" rx="4" fill="#FDE68A" />
          <text x="544" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#78350F">Navigation</text>
          <text x="544" y="97" textAnchor="middle" fontSize="9.5" fill="#78350F">Home, End,</text>
          <text x="544" y="111" textAnchor="middle" fontSize="9.5" fill="#78350F">Arrows</text>
          {/* Numpad */}
          <rect x="598" y="28" width="94" height="122" rx="4" fill="#99F6E4" />
          <text x="645" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#134E4A">Numeric</text>
          <text x="645" y="101" textAnchor="middle" fontSize="11" fontWeight="700" fill="#134E4A">Keypad</text>
          <text x="360" y="185" textAnchor="middle" fontSize="11.5" fill="#475569">
            Every key zone works together: typing, controlling, moving, and calculating.
          </text>
        </svg>
      );

    case 'home-row':
      return (
        <svg viewBox="0 0 700 130" className="w-full max-w-2xl h-auto" role="img" aria-label="Home row keys and finger placement guide">
          {[
            { k: 'A', f: 'L. Pinky', c: '#FEE2E2' },
            { k: 'S', f: 'L. Ring', c: '#FEF3C7' },
            { k: 'D', f: 'L. Middle', c: '#D1FAE5' },
            { k: 'F*', f: 'L. Index', c: '#BFDBFE' },
            { k: 'G', f: 'L. Index', c: '#DBEAFE' },
            { k: 'H', f: 'R. Index', c: '#DBEAFE' },
            { k: 'J*', f: 'R. Index', c: '#BFDBFE' },
            { k: 'K', f: 'R. Middle', c: '#D1FAE5' },
            { k: 'L', f: 'R. Ring', c: '#FEF3C7' },
            { k: ';', f: 'R. Pinky', c: '#FEE2E2' },
          ].map((item, i) => (
            <g key={item.k}>
              <rect x={22 + i * 66} y="20" width="58" height="58" rx="8" fill={item.c} stroke="#334155" strokeWidth="2" />
              <text x={51 + i * 66} y="55" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0F172A">{item.k}</text>
              <text x={51 + i * 66} y="98" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">{item.f}</text>
            </g>
          ))}
          <text x="350" y="120" textAnchor="middle" fontSize="10.5" fill="#1D4ED8">
            *F and J have small raised bumps so your index fingers find the Home Row without looking. Thumbs rest on the Spacebar.
          </text>
        </svg>
      );

    case 'windows-desktop':
      return (
        <svg viewBox="0 0 680 260" className="w-full max-w-2xl h-auto" role="img" aria-label="Illustrative diagram of the Windows Desktop interface">
          <rect x="20" y="14" width="640" height="232" rx="10" fill="#1D4ED8" stroke="#0F172A" strokeWidth="3" />
          {/* Wallpaper subtle hills */}
          <path d="M20 190 Q190 120 350 185 T660 165 L660 218 L20 218 Z" fill="#1E40AF" />
          {/* Desktop Icons */}
          {[
            { y: 34, label: 'Recycle Bin', color: '#E2E8F0' },
            { y: 86, label: 'MY SCHOOL', color: '#FACC15' },
            { y: 138, label: 'Chrome', color: '#34D399' },
          ].map((ic) => (
            <g key={ic.label}>
              <rect x="40" y={ic.y} width="34" height="30" rx="5" fill={ic.color} />
              <text x="57" y={ic.y + 42} textAnchor="middle" fontSize="9.5" fill="#FFFFFF">{ic.label}</text>
            </g>
          ))}
          {/* Label callout for wallpaper */}
          <rect x="240" y="75" width="210" height="58" rx="8" fill="#FFFFFF" fillOpacity="0.92" />
          <text x="345" y="99" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">Desktop Workspace</text>
          <text x="345" y="117" textAnchor="middle" fontSize="10.5" fill="#334155">Icons on the left · Wallpaper background</text>

          {/* Taskbar */}
          <rect x="20" y="214" width="640" height="32" rx="0" fill="#0F172A" />
          <rect x="220" y="220" width="22" height="20" rx="4" fill="#38BDF8" />
          <text x="231" y="234" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0F172A">W</text>
          <rect x="252" y="220" width="110" height="20" rx="10" fill="#1E293B" />
          <text x="275" y="234" fontSize="9.5" fill="#CBD5E1">Search</text>
          <rect x="372" y="220" width="20" height="20" rx="4" fill="#FACC15" />
          <rect x="398" y="220" width="20" height="20" rx="4" fill="#34D399" />
          <text x="612" y="234" textAnchor="middle" fontSize="9.5" fill="#E2E8F0">Wi-Fi · Vol · 10:30</text>
        </svg>
      );

    case 'folder-tree':
      return (
        <svg viewBox="0 0 680 220" className="w-full max-w-2xl h-auto" role="img" aria-label="Folder hierarchy for MY COMPUTER SCHOOL">
          <rect x="220" y="16" width="240" height="40" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="340" y="41" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#92400E">MY COMPUTER SCHOOL</text>
          <line x1="340" y1="56" x2="340" y2="86" stroke="#475569" strokeWidth="2" />
          <line x1="58" y1="86" x2="622" y2="86" stroke="#475569" strokeWidth="2" />
          {[
            { x: 16, name: 'Mathematics' },
            { x: 110, name: 'English' },
            { x: 204, name: 'Science' },
            { x: 298, name: 'Computer' },
            { x: 392, name: 'Pictures' },
            { x: 486, name: 'Projects' },
            { x: 580, name: 'Assignments' },
          ].map((f) => (
            <g key={f.name}>
              <line x1={f.x + 42} y1="86" x2={f.x + 42} y2="112" stroke="#475569" strokeWidth="2" />
              <rect x={f.x} y="112" width="84" height="44" rx="6" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
              <text x={f.x + 42} y="138" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E3A8A">{f.name}</text>
            </g>
          ))}
          <text x="340" y="190" textAnchor="middle" fontSize="11.5" fill="#475569">
            A neat folder tree helps you find every worksheet, picture, and project in seconds.
          </text>
        </svg>
      );

    case 'paint-interface':
      return (
        <svg viewBox="0 0 680 230" className="w-full max-w-2xl h-auto" role="img" aria-label="Illustrative Microsoft Paint interface">
          <rect x="20" y="14" width="640" height="202" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="14" width="640" height="58" rx="6" fill="#E2E8F0" />
          <rect x="34" y="24" width="120" height="38" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="94" y="47" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F172A">Tools: Pencil · Fill · Text</text>
          <rect x="166" y="24" width="120" height="38" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="226" y="47" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F172A">Brushes &amp; Eraser</text>
          <rect x="298" y="24" width="140" height="38" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="368" y="47" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0F172A">Shapes (Rect, Circle)</text>
          <rect x="450" y="24" width="194" height="38" rx="5" fill="#FFFFFF" stroke="#CBD5E1" />
          {['#000000', '#DC2626', '#2563EB', '#059669', '#FACC15', '#9333EA', '#F97316'].map((col, idx) => (
            <circle key={col} cx={470 + idx * 25} cy="43" r="8" fill={col} />
          ))}
          {/* White Canvas with simple house drawing */}
          <rect x="90" y="88" width="500" height="114" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="290,130 340,98 390,130" fill="#DC2626" />
          <rect x="302" y="130" width="76" height="54" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.5" />
          <rect x="331" y="152" width="18" height="32" fill="#92400E" />
          <circle cx="485" cy="118" r="16" fill="#FACC15" />
          <text x="155" y="148" fontSize="12" fill="#475569">Drawing Canvas</text>
        </svg>
      );

    case 'word-interface':
      return (
        <svg viewBox="0 0 680 240" className="w-full max-w-2xl h-auto" role="img" aria-label="Illustrative Microsoft Word window">
          <rect x="20" y="12" width="640" height="216" rx="8" fill="#E2E8F0" stroke="#1D4ED8" strokeWidth="2" />
          <rect x="20" y="12" width="640" height="28" rx="6" fill="#1D4ED8" />
          <text x="340" y="31" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFFFFF">Document1 — Microsoft Word (Illustrative Diagram)</text>
          {/* Ribbon */}
          <rect x="20" y="40" width="640" height="44" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <text x="36" y="58" fontSize="10.5" fontWeight="600" fill="#1E293B">File   Home   Insert   Layout   References   Review</text>
          <text x="36" y="75" fontSize="10" fill="#475569">Font: Calibri · Size: 12 · B  I  U · Alignment · Bullets · Table · Pictures</text>
          {/* Page sheet */}
          <rect x="170" y="96" width="340" height="122" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
          <text x="340" y="124" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A">My School Project Title</text>
          <line x1="196" y1="138" x2="484" y2="138" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <line x1="196" y1="154" x2="462" y2="154" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <line x1="196" y1="170" x2="475" y2="170" stroke="#CBD5E1" strokeWidth="5" strokeLinecap="round" />
          <text x="340" y="204" textAnchor="middle" fontSize="10" fill="#64748B">Footer · Page 1</text>
        </svg>
      );

    case 'excel-interface':
      return (
        <svg viewBox="0 0 680 235" className="w-full max-w-2xl h-auto" role="img" aria-label="Illustrative Microsoft Excel spreadsheet grid">
          <rect x="20" y="12" width="640" height="210" rx="8" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <rect x="20" y="12" width="640" height="28" rx="6" fill="#059669" />
          <text x="340" y="31" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFFFFF">Exam_Results.xlsx — Formula Bar &amp; Grid</text>
          {/* Formula bar */}
          <rect x="20" y="40" width="640" height="26" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="38" y="57" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#065F46">E2  |  fx   =SUM(B2:D2)</text>
          {/* Table header */}
          <g fontSize="11" fontWeight="700" fill="#0F172A">
            <rect x="20" y="66" width="44" height="28" fill="#E2E8F0" stroke="#CBD5E1" />
            {['A (Name)', 'B (Maths)', 'C (English)', 'D (Science)', 'E (Total)', 'F (Average)'].map((h, i) => (
              <g key={h}>
                <rect x={64 + i * 99.3} y="66" width="99.3" height="28" fill="#E2E8F0" stroke="#CBD5E1" />
                <text x={113 + i * 99.3} y="84" textAnchor="middle">{h}</text>
              </g>
            ))}
          </g>
          {[
            ['1', 'John', '80', '75', '85', '240', '80.0'],
            ['2', 'Mary', '90', '85', '80', '255', '85.0'],
            ['3', 'Peter', '70', '65', '75', '210', '70.0'],
          ].map((row, r) => (
            <g key={row[0]} fontSize="11" fill="#1E293B">
              <rect x="20" y={94 + r * 30} width="44" height="30" fill="#F1F5F9" stroke="#CBD5E1" />
              <text x="42" y={113 + r * 30} textAnchor="middle" fontWeight="600">{r + 2}</text>
              {row.slice(1).map((val, c) => (
                <g key={c}>
                  <rect x={64 + c * 99.3} y={94 + r * 30} width="99.3" height="30" fill={c === 4 && r === 0 ? '#DCFCE7' : '#FFFFFF'} stroke="#CBD5E1" />
                  <text x={113 + c * 99.3} y={113 + r * 30} textAnchor="middle" fontFamily={c > 0 ? 'JetBrains Mono, monospace' : 'inherit'}>{val}</text>
                </g>
              ))}
            </g>
          ))}
          <text x="340" y="206" textAnchor="middle" fontSize="10.5" fill="#047857">
            Each box is a Cell (like B2 or E2). Formulas always start with an equals sign (=).
          </text>
        </svg>
      );

    case 'excel-chart':
      return (
        <svg viewBox="0 0 600 220" className="w-full max-w-xl h-auto" role="img" aria-label="Bar chart of John, Mary, and Peter average scores">
          <rect x="20" y="14" width="560" height="192" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="300" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">Students' Average Examination Scores</text>
          {/* Axes */}
          <line x1="90" y1="60" x2="90" y2="170" stroke="#334155" strokeWidth="2" />
          <line x1="90" y1="170" x2="520" y2="170" stroke="#334155" strokeWidth="2" />
          {[0, 25, 50, 75, 100].map((v) => {
            const y = 170 - v * 1.05;
            return (
              <g key={v}>
                <line x1="85" y1={y} x2="520" y2={y} stroke="#E2E8F0" strokeWidth="1" />
                <text x="76" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B">{v}</text>
              </g>
            );
          })}
          {/* Bars */}
          <rect x="145" y={170 - 80 * 1.05} width="72" height={80 * 1.05} rx="4" fill="#2563EB" />
          <text x="181" y={162 - 80 * 1.05} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">80</text>
          <text x="181" y="188" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">John</text>

          <rect x="268" y={170 - 85 * 1.05} width="72" height={85 * 1.05} rx="4" fill="#059669" />
          <text x="304" y={162 - 85 * 1.05} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065F46">85</text>
          <text x="304" y="188" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">Mary</text>

          <rect x="391" y={170 - 70 * 1.05} width="72" height={70 * 1.05} rx="4" fill="#D97706" />
          <text x="427" y={162 - 70 * 1.05} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">70</text>
          <text x="427" y="188" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">Peter</text>
        </svg>
      );

    case 'powerpoint-interface':
      return (
        <svg viewBox="0 0 680 220" className="w-full max-w-2xl h-auto" role="img" aria-label="Illustrative PowerPoint interface">
          <rect x="20" y="12" width="640" height="196" rx="8" fill="#F8FAFC" stroke="#EA580C" strokeWidth="2" />
          <rect x="20" y="12" width="640" height="28" rx="6" fill="#C2410C" />
          <text x="340" y="31" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFFFFF">Solar_System.pptx — Microsoft PowerPoint</text>
          {/* Thumbnails */}
          {[1, 2, 3].map((n) => (
            <g key={n}>
              <rect x="36" y={54 + (n - 1) * 48} width="84" height="40" rx="3" fill="#FFFFFF" stroke={n === 1 ? '#EA580C' : '#CBD5E1'} strokeWidth={n === 1 ? 2.5 : 1} />
              <text x="78" y={78 + (n - 1) * 48} textAnchor="middle" fontSize="10" fill="#334155">Slide {n}</text>
            </g>
          ))}
          {/* Main slide */}
          <rect x="148" y="54" width="490" height="136" rx="6" fill="#1E3A8A" />
          <text x="393" y="106" textAnchor="middle" fontSize="22" fontWeight="700" fill="#FFFFFF">The Solar System</text>
          <text x="393" y="136" textAnchor="middle" fontSize="13" fill="#BFDBFE">Presented by Primary 5 Digital Club</text>
          <circle cx="578" cy="112" r="24" fill="#FACC15" />
        </svg>
      );

    case 'browser-anatomy':
      return (
        <svg viewBox="0 0 680 155" className="w-full max-w-2xl h-auto" role="img" aria-label="Parts of a web browser address bar">
          <rect x="20" y="20" width="640" height="100" rx="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <rect x="20" y="20" width="640" height="34" rx="8" fill="#E2E8F0" />
          <rect x="44" y="28" width="150" height="26" rx="6" fill="#FFFFFF" />
          <text x="119" y="45" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">Tab: Khan Academy</text>
          <text x="38" y="83" fontSize="14" fontWeight="700" fill="#475569">←  →  ↻</text>
          <rect x="112" y="64" width="522" height="30" rx="15" fill="#F1F5F9" stroke="#2563EB" strokeWidth="1.5" />
          <text x="134" y="83" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#059669">https://</text>
          <text x="195" y="83" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#1E293B">www.khanacademy.org</text>
          <text x="348" y="83" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#64748B">/math</text>
          <text x="164" y="138" textAnchor="middle" fontSize="10.5" fill="#059669">Secure connection</text>
          <text x="310" y="138" textAnchor="middle" fontSize="10.5" fill="#1D4ED8">Domain Name (Website)</text>
          <text x="480" y="138" textAnchor="middle" fontSize="10.5" fill="#475569">Specific Page Path</text>
        </svg>
      );

    case 'email-window':
      return (
        <svg viewBox="0 0 640 215" className="w-full max-w-2xl h-auto" role="img" aria-label="Anatomy of an email message">
          <rect x="20" y="14" width="600" height="186" rx="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <rect x="20" y="14" width="600" height="32" rx="8" fill="#1E3A8A" />
          <text x="40" y="35" fontSize="12" fontWeight="700" fill="#FFFFFF">New Message (Compose)</text>
          <text x="38" y="70" fontSize="11.5" fontWeight="700" fill="#475569">To:</text>
          <text x="108" y="70" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fill="#0F172A">teacher@academy-school.example</text>
          <line x1="34" y1="80" x2="606" y2="80" stroke="#E2E8F0" />
          <text x="38" y="102" fontSize="11.5" fontWeight="700" fill="#475569">Subject:</text>
          <text x="108" y="102" fontSize="11.5" fontWeight="600" fill="#1E3A8A">Submission of Science Assignment — John</text>
          <line x1="34" y1="112" x2="606" y2="112" stroke="#E2E8F0" />
          <text x="38" y="136" fontSize="11.5" fill="#334155">Dear Sir, please find attached my completed Science project.</text>
          <rect x="38" y="156" width="215" height="28" rx="6" fill="#DBEAFE" stroke="#2563EB" />
          <text x="145" y="174" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E3A8A">Attachment: Science_Project.docx</text>
          <rect x="518" y="156" width="84" height="28" rx="6" fill="#059669" />
          <text x="560" y="174" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Send</text>
        </svg>
      );

    case 'network-lan-wan':
      return (
        <svg viewBox="0 0 680 205" className="w-full max-w-2xl h-auto" role="img" aria-label="LAN versus WAN network diagram">
          <rect x="18" y="18" width="286" height="168" rx="12" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="161" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">LAN (Local Area Network)</text>
          <rect x="121" y="88" width="80" height="32" rx="6" fill="#1D4ED8" />
          <text x="161" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Router</text>
          <line x1="80" y1="74" x2="121" y2="96" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="242" y1="74" x2="201" y2="96" stroke="#1E3A8A" strokeWidth="2" />
          <line x1="161" y1="120" x2="161" y2="146" stroke="#1E3A8A" strokeWidth="2" />
          <rect x="44" y="58" width="44" height="26" rx="4" fill="#FFFFFF" stroke="#2563EB" />
          <text x="66" y="75" textAnchor="middle" fontSize="9.5" fill="#0F172A">PC 1</text>
          <rect x="234" y="58" width="44" height="26" rx="4" fill="#FFFFFF" stroke="#2563EB" />
          <text x="256" y="75" textAnchor="middle" fontSize="9.5" fill="#0F172A">PC 2</text>
          <rect x="131" y="146" width="60" height="26" rx="4" fill="#FFFFFF" stroke="#2563EB" />
          <text x="161" y="163" textAnchor="middle" fontSize="9.5" fill="#0F172A">Printer</text>

          {/* WAN */}
          <rect x="376" y="18" width="286" height="168" rx="12" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <text x="519" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">WAN (Wide Area Network)</text>
          <ellipse cx="519" cy="108" rx="70" ry="38" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="519" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">The Internet</text>
          <line x1="304" y1="104" x2="449" y2="104" stroke="#0F172A" strokeWidth="2.5" strokeDasharray="5 4" />
          <text x="340" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">Modem</text>
          <text x="519" y="170" textAnchor="middle" fontSize="10.5" fill="#047857">Connects cities, schools &amp; countries worldwide</text>
        </svg>
      );

    case 'scratch-blocks':
      return (
        <svg viewBox="0 0 640 215" className="w-full max-w-xl h-auto" role="img" aria-label="Example Scratch block stack for a mathematics quiz">
          <rect x="20" y="14" width="600" height="186" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Event block */}
          <rect x="52" y="34" width="230" height="30" rx="8" fill="#F59E0B" />
          <text x="66" y="54" fontSize="12.5" fontWeight="700" fill="#FFFFFF">when green flag clicked</text>
          {/* Variable block */}
          <rect x="52" y="67" width="248" height="28" rx="5" fill="#EA580C" />
          <text x="66" y="86" fontSize="12" fontWeight="600" fill="#FFFFFF">set [score v] to (0)</text>
          {/* Sensing block */}
          <rect x="52" y="98" width="290" height="28" rx="5" fill="#0EA5E9" />
          <text x="66" y="117" fontSize="12" fontWeight="600" fill="#FFFFFF">ask [What is 6 + 4?] and wait</text>
          {/* Control If-Else */}
          <rect x="52" y="129" width="260" height="58" rx="5" fill="#D97706" />
          <text x="66" y="147" fontSize="12" fontWeight="700" fill="#FFFFFF">if &lt;(answer) = (10)&gt; then</text>
          <rect x="74" y="153" width="220" height="24" rx="4" fill="#EA580C" />
          <text x="86" y="169" fontSize="11.5" fontWeight="600" fill="#FFFFFF">change [score v] by (1)</text>
          {/* Colour Legend */}
          <text x="392" y="52" fontSize="12" fontWeight="700" fill="#0F172A">Block Colour Legend</text>
          {[
            { y: 74, c: '#F59E0B', t: 'Events — starts script' },
            { y: 98, c: '#EA580C', t: 'Variables — stores score' },
            { y: 122, c: '#0EA5E9', t: 'Sensing — asks user' },
            { y: 146, c: '#D97706', t: 'Control — makes choice' },
            { y: 170, c: '#2563EB', t: 'Motion — moves sprite' },
          ].map((l) => (
            <g key={l.t}>
              <rect x="392" y={l.y - 11} width="14" height="14" rx="3" fill={l.c} />
              <text x="414" y={l.y} fontSize="11.5" fill="#334155">{l.t}</text>
            </g>
          ))}
        </svg>
      );

    case 'css-box-model':
      return (
        <svg viewBox="0 0 600 220" className="w-full max-w-xl h-auto" role="img" aria-label="CSS Box Model: Margin, Border, Padding, Content">
          <rect x="50" y="16" width="500" height="188" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" strokeDasharray="6 4" />
          <text x="300" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">MARGIN (outer space around box)</text>
          <rect x="108" y="48" width="384" height="130" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="4" />
          <text x="300" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">BORDER (solid outline around padding)</text>
          <rect x="166" y="80" width="268" height="78" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" />
          <text x="300" y="100" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">PADDING (cushion inside border)</text>
          <rect x="218" y="109" width="164" height="36" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <text x="300" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">CONTENT (Text / Image)</text>
        </svg>
      );

    case 'python-flow':
      return (
        <svg viewBox="0 0 680 120" className="w-full max-w-2xl h-auto" role="img" aria-label="Python input, convert, calculate, print flow">
          {[
            { x: 16, t: '1. input()', s: 'Gets text from user', c: '#DBEAFE', b: '#2563EB' },
            { x: 186, t: '2. int()', s: 'Converts to number', c: '#FEF3C7', b: '#D97706' },
            { x: 356, t: '3. Calculate', s: 'a + b = answer', c: '#D1FAE5', b: '#059669' },
            { x: 526, t: '4. print()', s: 'Displays answer', c: '#E0E7FF', b: '#4338CA' },
          ].map((box) => (
            <g key={box.t}>
              <rect x={box.x} y="20" width="138" height="76" rx="10" fill={box.c} stroke={box.b} strokeWidth="2" />
              <text x={box.x + 69} y="53" textAnchor="middle" fontSize="13.5" fontFamily="JetBrains Mono, monospace" fontWeight="700" fill="#0F172A">{box.t}</text>
              <text x={box.x + 69} y="75" textAnchor="middle" fontSize="10.5" fill="#334155">{box.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'ai-pipeline':
      return (
        <svg viewBox="0 0 680 150" className="w-full max-w-2xl h-auto" role="img" aria-label="How Artificial Intelligence learns from data and requires human verification">
          {[
            { x: 16, t: 'Training Data', s: 'Examples & facts', c: '#DBEAFE', b: '#2563EB' },
            { x: 186, t: 'Machine Learning', s: 'Finds patterns', c: '#FEF3C7', b: '#D97706' },
            { x: 356, t: 'AI Prediction', s: 'Answer or image', c: '#E0E7FF', b: '#4338CA' },
            { x: 526, t: 'Human Check', s: 'Verify with book!', c: '#D1FAE5', b: '#059669' },
          ].map((box) => (
            <g key={box.t}>
              <rect x={box.x} y="26" width="138" height="82" rx="10" fill={box.c} stroke={box.b} strokeWidth="2" />
              <text x={box.x + 69} y="60" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">{box.t}</text>
              <text x={box.x + 69} y="82" textAnchor="middle" fontSize="10.5" fill="#334155">{box.s}</text>
            </g>
          ))}
          <text x="340" y="136" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#DC2626">
            AI can make mistakes — always check answers against trusted textbooks and teachers.
          </text>
        </svg>
      );

    default:
      return null;
  }
}
