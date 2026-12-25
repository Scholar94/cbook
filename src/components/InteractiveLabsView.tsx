import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Download,
  Keyboard,
  Play,
  Puzzle,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';

type LabTab = 'typing' | 'html' | 'python' | 'drills';

// ---------------------------------------------------------------------------
// 1. Typing Trainer Data
// ---------------------------------------------------------------------------
const TYPING_DRILLS = [
  {
    id: 'home-row',
    title: 'Home Row Basics',
    moduleRef: 'Module 7',
    text: 'asdf jkl; fads lads flasks asks falls dads; asdf jkl; glad half dash',
  },
  {
    id: 'top-row',
    title: 'Top & Home Rows',
    moduleRef: 'Module 7',
    text: 'quite power write type your keyboard swiftly with both hands resting home',
  },
  {
    id: 'coder',
    title: 'Junior Coder Sentences',
    moduleRef: 'Module 7 & 19',
    text: 'print("Welcome to Junior Computer Mastery Academy") score = 100',
  },
  {
    id: 'safety',
    title: 'Digital Safety Pledge',
    moduleRef: 'Module 14',
    text: 'Always protect your password, check links carefully, and ask a trusted adult for help online.',
  },
];

const FINGER_GUIDE: Record<string, string> = {
  a: 'Left Pinky', q: 'Left Pinky', z: 'Left Pinky', '1': 'Left Pinky',
  s: 'Left Ring', w: 'Left Ring', x: 'Left Ring', '2': 'Left Ring',
  d: 'Left Middle', e: 'Left Middle', c: 'Left Middle', '3': 'Left Middle',
  f: 'Left Index (bump)', g: 'Left Index', r: 'Left Index', t: 'Left Index', v: 'Left Index', b: 'Left Index',
  j: 'Right Index (bump)', h: 'Right Index', u: 'Right Index', y: 'Right Index', n: 'Right Index', m: 'Right Index',
  k: 'Right Middle', i: 'Right Middle', ',': 'Right Middle',
  l: 'Right Ring', o: 'Right Ring', '.': 'Right Ring',
  ';': 'Right Pinky', p: 'Right Pinky', '/': 'Right Pinky', '"': 'Right Pinky', ')': 'Right Pinky', '(': 'Right Ring',
  ' ': 'Either Thumb (Spacebar)',
};

// ---------------------------------------------------------------------------
// 2. HTML/CSS Playground Presets
// ---------------------------------------------------------------------------
const HTML_PRESETS = [
  {
    name: 'Personal Card',
    html: `<div class="card">
  <h1>Hello! I am a Junior Coder</h1>
  <p>I am building my very own webpage with <strong>HTML</strong> and <strong>CSS</strong>.</p>
  <ul>
    <li>Typing accurately</li>
    <li>Scratch games</li>
    <li>Python quizzes</li>
  </ul>
  <button onclick="this.textContent='Awesome job!'">Click Me</button>
</div>`,
    css: `body {
  font-family: Arial, sans-serif;
  background: #eff6ff;
  padding: 20px;
  color: #0f172a;
}
.card {
  background: #ffffff;
  border: 2px solid #93c5fd;
  border-radius: 14px;
  padding: 20px;
  max-width: 440px;
  margin: 0 auto;
}
h1 { color: #1e3a8a; margin-top: 0; font-size: 22px; }
button {
  background: #0f766e;
  color: white;
  border: 0;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}`,
  },
  {
    name: 'School Timetable',
    html: `<h2>My Study Timetable</h2>
<table>
  <tr><th>Day</th><th>Topic</th><th>Minutes</th></tr>
  <tr><td>Monday</td><td>Typing & Word</td><td>60</td></tr>
  <tr><td>Wednesday</td><td>Excel Charts</td><td>60</td></tr>
  <tr><td>Friday</td><td>Scratch & Python</td><td>60</td></tr>
</table>`,
    css: `body { font-family: Arial, sans-serif; padding: 18px; background: #f8fafc; }
h2 { color: #1e3a8a; }
table { width: 100%; border-collapse: collapse; background: white; }
th { background: #1d4ed8; color: white; padding: 10px; text-align: left; }
td { border-bottom: 1px solid #e2e8f0; padding: 10px; }`,
  },
  {
    name: 'Safety Poster',
    html: `<section class="poster">
  <h1>STAY SAFE ONLINE</h1>
  <p>Think before you click. Keep passwords secret. Always tell a trusted adult.</p>
</section>`,
    css: `body { margin: 0; padding: 16px; background: #f1f5f9; font-family: Arial, sans-serif; }
.poster {
  background: linear-gradient(135deg, #1e3a8a, #0f766e);
  color: white;
  padding: 32px;
  border-radius: 16px;
  text-align: center;
}
h1 { color: #fde68a; letter-spacing: 1px; margin: 0 0 12px; }
p { font-size: 16px; margin: 0; line-height: 1.5; }`,
  },
];

// ---------------------------------------------------------------------------
// 3. Python Starter Scripts & Safe Offline Interpreter
// ---------------------------------------------------------------------------
const PYTHON_PRESETS = [
  {
    name: 'Welcome',
    inputs: 'Mary\n10',
    code: `# Welcome programme
name = input("Enter your name: ")
age = int(input("Enter your age: "))
print("Welcome,", name)
print("Next year you will be", age + 1, "years old!")`,
  },
  {
    name: 'Times Table',
    inputs: '7',
    code: `# Multiplication Table Generator
table = int(input("Which times table? "))
for i in range(1, 13):
    print(table, "x", i, "=", table * i)`,
  },
  {
    name: 'Grading System',
    inputs: '84',
    code: `# Student Grading System
mark = int(input("Enter exam score (0-100): "))
if mark >= 90:
    print("Grade: A — Excellent")
elif mark >= 80:
    print("Grade: B — Very Good")
elif mark >= 70:
    print("Grade: C — Good")
elif mark >= 60:
    print("Grade: D — Satisfactory")
elif mark >= 50:
    print("Grade: E — Needs Improvement")
else:
    print("Grade: F — Requires Further Training")`,
  },
  {
    name: 'Maths Quiz',
    inputs: '15\n35\n6',
    code: `# Standalone 3-Question Maths Quiz
score = 0
q1 = int(input("9 + 6 = "))
if q1 == 15:
    print("Correct!")
    score = score + 1
else:
    print("Answer is 15")

q2 = int(input("7 * 5 = "))
if q2 == 35:
    print("Correct!")
    score = score + 1
else:
    print("Answer is 35")

q3 = int(input("18 / 3 = "))
if q3 == 6:
    print("Correct!")
    score = score + 1
else:
    print("Answer is 6")

print("Final Score:", score, "/ 3")`,
  },
];

// Clean safe offline Python subset evaluator (no eval of untrusted JS)
function splitTopLevelArgs(str: string): string[] {
  const args: string[] = [];
  let current = '';
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      current += ch;
      if (ch === quote && str[i - 1] !== '\\') quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === '(') {
      depth++;
      current += ch;
    } else if (ch === ')') {
      depth--;
      current += ch;
    } else if (ch === ',' && depth === 0) {
      args.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) args.push(current.trim());
  return args;
}

function runOfflinePython(code: string, rawInputs: string): { output: string[]; error?: string } {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  const inputs = rawInputs.split('\n');
  let inputIdx = 0;
  const env: Record<string, string | number | boolean> = {};
  const output: string[] = [];
  let steps = 0;
  const MAX_STEPS = 2000;

  const evalExpr = (raw: string): string | number | boolean => {
    const s = raw.trim();
    if (!s) return '';
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      return s.slice(1, -1);
    }
    if (s === 'True') return true;
    if (s === 'False') return false;
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
    if (s in env) return env[s];

    // Wrap parentheses if entire expression is wrapped
    if (s.startsWith('(') && s.endsWith(')')) {
      let d = 0;
      let wrapsAll = true;
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') d++;
        else if (s[i] === ')') d--;
        if (d === 0 && i < s.length - 1) { wrapsAll = false; break; }
      }
      if (wrapsAll) return evalExpr(s.slice(1, -1));
    }

    // Function calls
    const fnMatch = s.match(/^([a-zA-Z_]\w*)\(([\s\S]*)\)$/);
    if (fnMatch) {
      const fn = fnMatch[1];
      const inner = fnMatch[2];
      if (fn === 'input') {
        const promptVal = inner.trim() ? String(evalExpr(inner)) : '';
        const val = inputIdx < inputs.length ? inputs[inputIdx++] : '';
        output.push(`${promptVal}${val}`);
        return val;
      }
      if (fn === 'int') return Math.trunc(Number(evalExpr(inner)));
      if (fn === 'float') return Number(evalExpr(inner));
      if (fn === 'str') return String(evalExpr(inner));
      if (fn === 'len') return String(evalExpr(inner)).length;
    }

    // Logical ops (and / or)
    const orParts = splitByKeyword(s, ' or ');
    if (orParts.length > 1) return orParts.some((p) => Boolean(evalExpr(p)));
    const andParts = splitByKeyword(s, ' and ');
    if (andParts.length > 1) return andParts.every((p) => Boolean(evalExpr(p)));

    // Comparisons
    for (const op of ['==', '!=', '>=', '<=', '>', '<']) {
      const parts = splitByOperator(s, op);
      if (parts.length === 2) {
        const l = evalExpr(parts[0]);
        const r = evalExpr(parts[1]);
        if (op === '==') return l === r;
        if (op === '!=') return l !== r;
        if (op === '>=') return Number(l) >= Number(r);
        if (op === '<=') return Number(l) <= Number(r);
        if (op === '>') return Number(l) > Number(r);
        if (op === '<') return Number(l) < Number(r);
      }
    }

    // + and -
    const addParts = splitAddSub(s);
    if (addParts.length > 1) {
      let acc: string | number = evalExpr(addParts[0].expr) as string | number;
      for (let i = 1; i < addParts.length; i++) {
        const val = evalExpr(addParts[i].expr);
        if (addParts[i].op === '+') {
          acc = typeof acc === 'string' || typeof val === 'string' ? `${acc}${val}` : Number(acc) + Number(val);
        } else {
          acc = Number(acc) - Number(val);
        }
      }
      return acc;
    }

    // * / %
    const mulParts = splitMulDiv(s);
    if (mulParts.length > 1) {
      let acc = Number(evalExpr(mulParts[0].expr));
      for (let i = 1; i < mulParts.length; i++) {
        const val = Number(evalExpr(mulParts[i].expr));
        if (mulParts[i].op === '*') acc *= val;
        else if (mulParts[i].op === '/') acc = val === 0 ? NaN : acc / val;
        else if (mulParts[i].op === '%') acc %= val;
      }
      return acc;
    }

    throw new Error(`Could not understand expression: ${s}`);
  };

  function splitByKeyword(s: string, kw: string): string[] {
    let quote: string | null = null;
    let d = 0;
    const out: string[] = [];
    let last = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quote) { if (ch === quote) quote = null; continue; }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(') d++;
      else if (ch === ')') d--;
      else if (d === 0 && s.startsWith(kw, i)) {
        out.push(s.slice(last, i));
        i += kw.length - 1;
        last = i + 1;
      }
    }
    out.push(s.slice(last));
    return out;
  }

  function splitByOperator(s: string, op: string): string[] {
    let quote: string | null = null;
    let d = 0;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quote) { if (ch === quote) quote = null; continue; }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(') d++;
      else if (ch === ')') d--;
      else if (d === 0 && s.startsWith(op, i)) {
        if ((op === '<' || op === '>') && s[i + 1] === '=') continue;
        return [s.slice(0, i), s.slice(i + op.length)];
      }
    }
    return [s];
  }

  function splitAddSub(s: string): { op: string; expr: string }[] {
    const out: { op: string; expr: string }[] = [];
    let quote: string | null = null;
    let d = 0;
    let last = 0;
    let op = '+';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quote) { if (ch === quote) quote = null; continue; }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(') d++;
      else if (ch === ')') d--;
      else if (d === 0 && i > 0 && (ch === '+' || ch === '-')) {
        const prev = s.slice(last, i).trim();
        if (prev && !/[+\-*/%=<>!(,]$/.test(prev)) {
          out.push({ op, expr: prev });
          op = ch;
          last = i + 1;
        }
      }
    }
    out.push({ op, expr: s.slice(last).trim() });
    return out;
  }

  function splitMulDiv(s: string): { op: string; expr: string }[] {
    const out: { op: string; expr: string }[] = [];
    let quote: string | null = null;
    let d = 0;
    let last = 0;
    let op = '*';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (quote) { if (ch === quote) quote = null; continue; }
      if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '(') d++;
      else if (ch === ')') d--;
      else if (d === 0 && (ch === '*' || ch === '/' || ch === '%')) {
        out.push({ op, expr: s.slice(last, i).trim() });
        op = ch;
        last = i + 1;
      }
    }
    out.push({ op, expr: s.slice(last).trim() });
    return out;
  }

  const getIndent = (line: string) => line.length - line.trimStart().length;

  const execBlock = (start: number, baseIndent: number): number => {
    let i = start;
    while (i < lines.length) {
      if (++steps > MAX_STEPS) throw new Error('Loop stopped safely (too many steps).');
      const raw = lines[i];
      const trimmed = raw.trim();
      if (!trimmed || trimmed.startsWith('#')) { i++; continue; }
      const indent = getIndent(raw);
      if (indent < baseIndent) break;

      if (trimmed.startsWith('print(') && trimmed.endsWith(')')) {
        const args = splitTopLevelArgs(trimmed.slice(6, -1));
        output.push(args.map((a) => String(evalExpr(a))).join(' '));
        i++;
      } else if (trimmed.startsWith('if ') && trimmed.endsWith(':')) {
        let taken = false;
        let cur = i;
        while (cur < lines.length) {
          const t = lines[cur].trim();
          const curInd = getIndent(lines[cur]);
          if (curInd !== indent) break;
          let isIf = t.startsWith('if ') && t.endsWith(':');
          let isElif = t.startsWith('elif ') && t.endsWith(':');
          let isElse = t === 'else:';
          if (cur !== i && isIf) break;
          if (!isIf && !isElif && !isElse) break;

          const bodyStart = cur + 1;
          let bodyEnd = bodyStart;
          while (bodyEnd < lines.length) {
            const bt = lines[bodyEnd].trim();
            if (!bt || bt.startsWith('#')) { bodyEnd++; continue; }
            if (getIndent(lines[bodyEnd]) <= indent) break;
            bodyEnd++;
          }

          if (!taken) {
            const cond = isElse ? true : isIf ? Boolean(evalExpr(t.slice(3, -1))) : Boolean(evalExpr(t.slice(5, -1)));
            if (cond) {
              execBlock(bodyStart, indent + 1);
              taken = true;
            }
          }
          cur = bodyEnd;
          if (isElse) break;
        }
        i = cur;
      } else if (trimmed.startsWith('for ') && trimmed.endsWith(':')) {
        const m = trimmed.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\((.+)\):$/);
        if (!m) throw new Error(`SyntaxError in for loop: ${trimmed}`);
        const varName = m[1];
        const rArgs = splitTopLevelArgs(m[2]).map((a) => Number(evalExpr(a)));
        const rStart = rArgs.length >= 2 ? rArgs[0] : 0;
        const rEnd = rArgs.length >= 2 ? rArgs[1] : rArgs[0];
        const rStep = rArgs.length >= 3 ? rArgs[2] : 1;
        let bodyEnd = i + 1;
        while (bodyEnd < lines.length) {
          const bt = lines[bodyEnd].trim();
          if (!bt || bt.startsWith('#')) { bodyEnd++; continue; }
          if (getIndent(lines[bodyEnd]) <= indent) break;
          bodyEnd++;
        }
        for (let v = rStart; rStep > 0 ? v < rEnd : v > rEnd; v += rStep) {
          if (++steps > MAX_STEPS) throw new Error('Loop stopped safely (too many steps).');
          env[varName] = v;
          execBlock(i + 1, indent + 1);
        }
        i = bodyEnd;
      } else if (trimmed.startsWith('while ') && trimmed.endsWith(':')) {
        const condExpr = trimmed.slice(6, -1);
        let bodyEnd = i + 1;
        while (bodyEnd < lines.length) {
          const bt = lines[bodyEnd].trim();
          if (!bt || bt.startsWith('#')) { bodyEnd++; continue; }
          if (getIndent(lines[bodyEnd]) <= indent) break;
          bodyEnd++;
        }
        while (Boolean(evalExpr(condExpr))) {
          if (++steps > MAX_STEPS) throw new Error('Loop stopped safely (too many steps).');
          execBlock(i + 1, indent + 1);
        }
        i = bodyEnd;
      } else if (trimmed.includes('=') && !trimmed.startsWith('==')) {
        const eqIdx = trimmed.indexOf('=');
        const varName = trimmed.slice(0, eqIdx).trim();
        const rhs = trimmed.slice(eqIdx + 1).trim();
        env[varName] = evalExpr(rhs);
        i++;
      } else {
        i++;
      }
    }
    return i;
  };

  try {
    execBlock(0, 0);
    return { output };
  } catch (err) {
    return { output, error: err instanceof Error ? err.message : String(err) };
  }
}

// ---------------------------------------------------------------------------
// 4. Hardware & Logic Drills Data
// ---------------------------------------------------------------------------
const PORT_DRILLS = [
  { port: 'HDMI Port', answer: 'Connects monitors, TVs, and projectors (video + audio)' },
  { port: 'USB Port', answer: 'Connects flash drives, mice, keyboards, and printers' },
  { port: 'Ethernet (RJ-45)', answer: 'Plugs in a wired internet network cable' },
  { port: '3.5 mm Audio Jack', answer: 'Connects wired headphones or external speakers' },
  { port: 'Power Port', answer: 'Supplies electricity or charges the laptop battery' },
];

const FOLDER_FILES = [
  { name: 'Maths_Quiz.py', target: 'Projects' },
  { name: 'Birthday_Flyer.png', target: 'Pictures' },
  { name: 'Essay_Planets.docx', target: 'Documents' },
  { name: 'Class_Marks.xlsx', target: 'Maths' },
  { name: 'My_Website_index.html', target: 'Projects' },
  { name: 'School_Flag.jpg', target: 'Pictures' },
];

const EXCEL_CHALLENGES = [
  { prompt: 'Add cells B2, B3, B4, and B5 together:', answer: '=SUM(B2:B5)', hint: 'Start with = and use SUM with a colon (:).' },
  { prompt: 'Find the average mark in C2 through C5:', answer: '=AVERAGE(C2:C5)', hint: 'Use =AVERAGE(start:end).' },
  { prompt: 'Find the highest score in B2 through B5:', answer: '=MAX(B2:B5)', hint: 'Use MAX.' },
  { prompt: 'Count how many times "Present" appears in D2:D6:', answer: '=COUNTIF(D2:D6,"Present")', hint: 'Use COUNTIF with quotes around Present.' },
];

const BUG_PUZZLES = [
  {
    title: 'Bug 1 — Python Joined Numbers Instead of Adding',
    snippet: `a = input("First number: ")\nb = input("Second number: ")\nprint(a + b)  # prints 53 instead of 8!`,
    options: [
      'Wrap input() with int(...) so text becomes numbers',
      'Change + to *',
      'Delete print()',
    ],
    correct: 0,
    explanation: 'input() always returns text (string). Using int(input(...)) converts "5" and "3" into numbers so 5 + 3 = 8.',
  },
  {
    title: 'Bug 2 — Missing Colon in If Statement',
    snippet: `score = 90\nif score >= 80\n    print("Well done!")`,
    options: [
      'Add a colon (:) after 80',
      'Remove all spaces before print',
      'Change score to text',
    ],
    correct: 0,
    explanation: 'Python requires a colon (:) at the end of if, elif, else, for, while, and def lines.',
  },
  {
    title: 'Bug 3 — Scratch Quiz Score Never Resets',
    snippet: `when green flag clicked\nrepeat (5)\n  change [score] by (1)`,
    options: [
      'Insert set [score] to (0) directly under the green flag',
      'Change repeat (5) to repeat (0)',
      'Remove the green flag block',
    ],
    correct: 0,
    explanation: 'Without initialising score to 0, old points from the previous game stay added on!',
  },
  {
    title: 'Bug 4 — CSS Ignored in British Spelling',
    snippet: `h1 {\n  colour: darkblue;\n  text-align: centre;\n}`,
    options: [
      'Use CSS American spelling: color and center',
      'Put # before darkblue',
      'Delete the curly braces { }',
    ],
    correct: 0,
    explanation: 'Inside CSS code, browsers only recognise American spellings: color and center.',
  },
];

export const InteractiveLabsView: React.FC<{ initialTab?: LabTab }> = ({ initialTab = 'typing' }) => {
  const [tab, setTab] = useState<LabTab>(initialTab);

  // Typing state
  const [drillIdx, setDrillIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [bestWpm, setBestWpm] = useState<number>(() => {
    try { return Number(localStorage.getItem('jcma_best_wpm_v1') || 0); } catch { return 0; }
  });
  const typingRef = useRef<HTMLTextAreaElement>(null);

  const currentDrill = TYPING_DRILLS[drillIdx];
  const typingStats = useMemo(() => {
    let errors = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] !== currentDrill.text[i]) errors++;
    }
    const elapsedMin = startTime ? Math.max(((endTime || Date.now()) - startTime) / 60000, 1 / 60) : 0;
    const wpm = elapsedMin > 0 ? Math.round((typed.length / 5) / elapsedMin) : 0;
    const acc = typed.length > 0 ? Math.max(0, Math.round(((typed.length - errors) / typed.length) * 100)) : 100;
    const nextChar = currentDrill.text[typed.length] || '';
    const done = typed.length >= currentDrill.text.length;
    return { errors, wpm, acc, nextChar, done };
  }, [typed, currentDrill.text, startTime, endTime]);

  useEffect(() => {
    if (typingStats.done && typingStats.wpm > bestWpm) {
      setBestWpm(typingStats.wpm);
      try { localStorage.setItem('jcma_best_wpm_v1', String(typingStats.wpm)); } catch { /* ignore */ }
    }
  }, [typingStats.done, typingStats.wpm, bestWpm]);

  const handleTypingChange = (val: string) => {
    if (!startTime && val.length > 0) setStartTime(Date.now());
    const clamped = val.slice(0, currentDrill.text.length);
    setTyped(clamped);
    if (clamped.length >= currentDrill.text.length && !endTime) setEndTime(Date.now());
  };

  const resetTyping = (nextIdx = drillIdx) => {
    setDrillIdx(nextIdx);
    setTyped('');
    setStartTime(null);
    setEndTime(null);
    setTimeout(() => typingRef.current?.focus(), 40);
  };

  // HTML Playground state
  const [presetIdx, setPresetIdx] = useState(0);
  const [htmlCode, setHtmlCode] = useState(HTML_PRESETS[0].html);
  const [cssCode, setCssCode] = useState(HTML_PRESETS[0].css);

  const previewDoc = `<!doctype html><html><head><style>${cssCode}</style></head><body>${htmlCode}</body></html>`;

  const downloadHtml = () => {
    const blob = new Blob([previewDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my_junior_website.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  // Python Runner state
  const [pyPresetIdx, setPyPresetIdx] = useState(0);
  const [pyCode, setPyCode] = useState(PYTHON_PRESETS[0].code);
  const [pyInputs, setPyInputs] = useState(PYTHON_PRESETS[0].inputs);
  const [pyOutput, setPyOutput] = useState<string[]>([]);
  const [pyError, setPyError] = useState<string | null>(null);

  const handleRunPython = () => {
    const res = runOfflinePython(pyCode, pyInputs);
    setPyOutput(res.output);
    setPyError(res.error || null);
  };

  // Drills state
  const [portPicks, setPortPicks] = useState<Record<string, string>>({});
  const [folderPicks, setFolderPicks] = useState<Record<string, string>>({});
  const [excelInputs, setExcelInputs] = useState<Record<number, string>>({});
  const [bugPicks, setBugPicks] = useState<Record<number, number>>({});

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div>
        <div className="text-xs font-semibold text-blue-700 mb-1">
          Interactive Practice Studios · Works 100% Offline
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 text-balance">
          Hands-On Computer Labs
        </h1>
        <p className="mt-2 text-[15px] text-slate-600 max-w-2xl">
          Practise touch typing, build live HTML/CSS webpages, run Python scripts directly in your browser, and solve interactive hardware and debugging drills.
        </p>
      </div>

      {/* Tab Bar */}
      <div className="no-print flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'typing', label: 'Typing Trainer', icon: Keyboard },
          { id: 'html', label: 'HTML/CSS Playground', icon: Code2 },
          { id: 'python', label: 'Python Runner', icon: Terminal },
          { id: 'drills', label: 'Hardware & Logic Drills', icon: Puzzle },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as LabTab)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                active ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* LAB 1: TYPING TRAINER */}
      {tab === 'typing' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {TYPING_DRILLS.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => resetTyping(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    drillIdx === idx ? 'bg-blue-50 text-blue-900 border border-blue-300' : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {d.title}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => resetTyping(drillIdx)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Drill
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-100">
            <div>
              <div className="text-2xl font-display font-bold text-blue-700 tabular-nums">{typingStats.wpm}</div>
              <div className="text-xs text-slate-500">Speed (WPM)</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-emerald-700 tabular-nums">{typingStats.acc}%</div>
              <div className="text-xs text-slate-500">Accuracy</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-red-600 tabular-nums">{typingStats.errors}</div>
              <div className="text-xs text-slate-500">Errors</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-amber-700 tabular-nums">{bestWpm}</div>
              <div className="text-xs text-slate-500">Best WPM Saved</div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 font-mono text-lg sm:text-xl leading-relaxed tracking-wide select-none">
            {currentDrill.text.split('').map((ch, i) => {
              let cls = 'text-slate-400';
              if (i < typed.length) {
                cls = typed[i] === ch ? 'text-emerald-700 font-semibold' : 'text-white bg-red-500 rounded px-0.5';
              } else if (i === typed.length) {
                cls = 'text-blue-900 bg-blue-200/80 rounded underline decoration-blue-700';
              }
              return (
                <span key={i} className={cls}>
                  {ch}
                </span>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <span>
              Next Key:{' '}
              <strong className="font-mono text-blue-800">
                {typingStats.done ? 'Complete!' : typingStats.nextChar === ' ' ? 'SPACEBAR' : typingStats.nextChar}
              </strong>
            </span>
            {!typingStats.done && (
              <span>
                Finger Hint:{' '}
                <strong className="text-emerald-800">
                  {FINGER_GUIDE[typingStats.nextChar.toLowerCase()] || 'Nearest home-row finger'}
                </strong>
              </span>
            )}
          </div>

          <textarea
            ref={typingRef}
            rows={3}
            value={typed}
            onChange={(e) => handleTypingChange(e.target.value)}
            placeholder="Click here and start typing the sentence above…"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 font-mono text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            spellCheck={false}
          />

          {typingStats.done && (
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-950 font-medium">
              Drill complete! You typed at <strong>{typingStats.wpm} WPM</strong> with <strong>{typingStats.acc}% accuracy</strong>. Try again to beat your best score!
            </div>
          )}
        </section>
      )}

      {/* LAB 2: LIVE HTML/CSS PLAYGROUND */}
      {tab === 'html' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {HTML_PRESETS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setPresetIdx(idx);
                    setHtmlCode(p.html);
                    setCssCode(p.css);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    presetIdx === idx ? 'bg-blue-50 text-blue-900 border border-blue-300' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={downloadHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download .html File
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-900 overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-800 text-xs font-mono text-amber-300 font-semibold">
                  index.html (Editable)
                </div>
                <textarea
                  rows={10}
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  spellCheck={false}
                  className="w-full p-3.5 bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm focus:outline-none resize-y"
                />
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-900 overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-800 text-xs font-mono text-sky-300 font-semibold">
                  style.css (Editable — remember American spelling: color, center)
                </div>
                <textarea
                  rows={9}
                  value={cssCode}
                  onChange={(e) => setCssCode(e.target.value)}
                  spellCheck={false}
                  className="w-full p-3.5 bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm focus:outline-none resize-y"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-300 bg-white overflow-hidden flex flex-col min-h-[420px]">
              <div className="px-3.5 py-2 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-600">
                Live Sandboxed Browser Output
              </div>
              <iframe
                title="Live HTML and CSS Sandbox"
                srcDoc={previewDoc}
                sandbox="allow-scripts"
                className="flex-1 w-full bg-white border-0"
              />
            </div>
          </div>
        </section>
      )}

      {/* LAB 3: BROWSER PYTHON RUNNER */}
      {tab === 'python' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {PYTHON_PRESETS.map((p, idx) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setPyPresetIdx(idx);
                    setPyCode(p.code);
                    setPyInputs(p.inputs);
                    setPyOutput([]);
                    setPyError(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    pyPresetIdx === idx ? 'bg-blue-50 text-blue-900 border border-blue-300' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleRunPython}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Run Python
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-900 overflow-hidden">
                <div className="px-3.5 py-2 bg-slate-800 text-xs font-mono text-emerald-300 font-semibold">
                  script.py (Offline Junior Python Engine)
                </div>
                <textarea
                  rows={14}
                  value={pyCode}
                  onChange={(e) => setPyCode(e.target.value)}
                  spellCheck={false}
                  className="w-full p-3.5 bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm focus:outline-none resize-y leading-relaxed"
                />
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Simulated user input() lines (one answer per line):
                </label>
                <textarea
                  rows={3}
                  value={pyInputs}
                  onChange={(e) => setPyInputs(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-300 bg-slate-950 text-slate-100 flex flex-col min-h-[320px] overflow-hidden">
              <div className="px-3.5 py-2 bg-slate-800 text-xs font-mono text-slate-300">
                Terminal Output
              </div>
              <pre className="flex-1 p-4 font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed overflow-auto">
                {pyOutput.length === 0 && !pyError
                  ? 'Click "Run Python" to execute your script offline right here!'
                  : pyOutput.join('\n')}
                {pyError ? `\n\nError: ${pyError}` : ''}
              </pre>
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Supports variables, print(), input(), int()/float()/str()/len(), arithmetic (+, −, *, /, %), comparisons, if/elif/else, for range loops, and while loops completely offline without external downloads.
          </p>
        </section>
      )}

      {/* LAB 4: HARDWARE, FOLDER, EXCEL & DEBUGGING DRILLS */}
      {tab === 'drills' && (
        <div className="space-y-6">
          {/* Drill A: Computer Port Matcher */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
              1. Computer Port Matcher (Module 3)
            </h2>
            <p className="text-sm text-slate-600 mb-4">Match each computer port with its exact job.</p>
            <div className="space-y-3">
              {PORT_DRILLS.map((d) => {
                const pick = portPicks[d.port] || '';
                const ok = pick === d.answer;
                return (
                  <div key={d.port} className="grid gap-2 sm:grid-cols-12 items-center pb-3 border-b border-slate-100 last:border-b-0">
                    <div className="sm:col-span-3 font-semibold text-sm text-slate-900">{d.port}</div>
                    <div className="sm:col-span-7">
                      <select
                        value={pick}
                        onChange={(e) => setPortPicks((p) => ({ ...p, [d.port]: e.target.value }))}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
                      >
                        <option value="">Choose its job…</option>
                        {PORT_DRILLS.map((opt) => (
                          <option key={opt.answer} value={opt.answer}>{opt.answer}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2 text-xs font-semibold">
                      {pick && (ok ? <span className="text-emerald-700 inline-flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> Correct</span> : <span className="text-red-600 inline-flex items-center gap-1"><XCircle className="w-4 h-4" /> Try again</span>)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Drill B: Folder Organisation */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
              2. Folder Organisation Sorter (Module 6)
            </h2>
            <p className="text-sm text-slate-600 mb-4">File each item neatly inside <code>MY COMPUTER SCHOOL</code>.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {FOLDER_FILES.map((f) => {
                const pick = folderPicks[f.name] || '';
                const ok = pick === f.target;
                return (
                  <div key={f.name} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-800">{f.name}</span>
                    <div className="flex items-center gap-1.5">
                      <select
                        value={pick}
                        onChange={(e) => setFolderPicks((p) => ({ ...p, [f.name]: e.target.value }))}
                        className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
                      >
                        <option value="">Folder…</option>
                        {['Documents', 'Pictures', 'Maths', 'Projects'].map((fo) => (
                          <option key={fo} value={fo}>{fo}</option>
                        ))}
                      </select>
                      {pick && (ok ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-red-500" />)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Drill C: Excel Formula Builder */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
              3. Excel Formula Builder (Module 10)
            </h2>
            <p className="text-sm text-slate-600 mb-4">Type the exact spreadsheet formula (spaces ignored).</p>
            <div className="space-y-3">
              {EXCEL_CHALLENGES.map((ex, i) => {
                const val = excelInputs[i] || '';
                const norm = (s: string) => s.replace(/\s+/g, '').toUpperCase();
                const ok = val.trim().length > 0 && norm(val) === norm(ex.answer);
                return (
                  <div key={i} className="grid gap-2 sm:grid-cols-12 items-center">
                    <div className="sm:col-span-5 text-sm text-slate-800">{ex.prompt}</div>
                    <div className="sm:col-span-5">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => setExcelInputs((p) => ({ ...p, [i]: e.target.value }))}
                        placeholder={ex.hint}
                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 font-mono text-xs sm:text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2 text-xs font-semibold">
                      {val.trim() && (ok ? <span className="text-emerald-700">✓ Exact!</span> : <span className="text-amber-700">Check hint</span>)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Drill D: Bug-Spotter */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
              4. Debugging Bug-Spotter Puzzles (Modules 17, 18 &amp; 19)
            </h2>
            <div className="grid gap-4 md:grid-cols-2 mt-4">
              {BUG_PUZZLES.map((b, i) => {
                const pick = bugPicks[i];
                const ok = pick === b.correct;
                return (
                  <div key={b.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                    <div className="font-semibold text-sm text-slate-900">{b.title}</div>
                    <pre className="rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs overflow-x-auto">{b.snippet}</pre>
                    <div className="space-y-1.5">
                      {b.options.map((opt, oi) => (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => setBugPicks((p) => ({ ...p, [i]: oi }))}
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs cursor-pointer ${
                            pick === oi
                              ? oi === b.correct
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                                : 'bg-red-50 border-red-400 text-red-900'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {pick !== undefined && (
                      <p className={`text-xs ${ok ? 'text-emerald-800' : 'text-red-700'}`}>
                        {ok ? 'Fixed! ' : 'Not quite. '}{b.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
