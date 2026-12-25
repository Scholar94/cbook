import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Cloud, Download, Plus, Printer, ShieldCheck, Trash2, Users } from 'lucide-react';
import { UserRole } from '../data/i18n';
import { QUIZ_SCORES_KEY } from './ModuleQuiz';
import { useFirebaseAuth } from './AuthContext';
import {
  deleteStudentRecord,
  loadClassroomRoster,
  upsertStudentRecord,
} from '../lib/cloudSync';

interface StudentRecord {
  id: string;
  name: string;
  classGroup: string;
  attendance: number; // /10
  practicals: number; // /30
  assignments: number; // /10
  moduleTests: number; // /20
  finalExam: number; // /30
  note: string;
}

const ROSTER_KEY = 'jcma_classroom_roster_v1';

function gradeFor(total: number): { letter: string; remark: string } {
  if (total >= 90) return { letter: 'A', remark: 'Excellent' };
  if (total >= 80) return { letter: 'B', remark: 'Very Good' };
  if (total >= 70) return { letter: 'C', remark: 'Good' };
  if (total >= 60) return { letter: 'D', remark: 'Satisfactory' };
  if (total >= 50) return { letter: 'E', remark: 'Needs Improvement' };
  return { letter: 'F', remark: 'Requires Further Training' };
}

interface TeacherDashboardViewProps {
  role: UserRole;
  readModulesCount: number;
  onOpenCertificates: () => void;
  onClearAllData: () => void;
}

export const TeacherDashboardView: React.FC<TeacherDashboardViewProps> = ({
  role,
  readModulesCount,
  onOpenCertificates,
  onClearAllData,
}) => {
  const [students, setStudents] = useState<StudentRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ROSTER_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [newName, setNewName] = useState('');
  const [newGroup, setNewGroup] = useState('Year 5A');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [cloudRosterReady, setCloudRosterReady] = useState(false);
  const { user, authReady } = useFirebaseAuth();
  const editTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    if (!authReady || !user) {
      setCloudRosterReady(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const remote = await loadClassroomRoster(user.uid);
        if (cancelled) return;
        setStudents((prev) => {
          const map = new Map<string, StudentRecord>();
          prev.forEach((s) => map.set(s.id, s));
          remote.forEach((s) => map.set(s.id, s));
          const merged = Array.from(map.values());
          try { localStorage.setItem(ROSTER_KEY, JSON.stringify(merged)); } catch { /* ignore */ }
          return merged;
        });
        setCloudRosterReady(true);
      } catch {
        setCloudRosterReady(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authReady, user?.uid]);

  useEffect(() => {
    return () => {
      Object.values(editTimersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const quizStats = useMemo(() => {
    try {
      const raw = localStorage.getItem(QUIZ_SCORES_KEY);
      const map = raw ? (JSON.parse(raw) as Record<string, { best: number; total: number }>) : {};
      const entries = Object.values(map);
      if (entries.length === 0) return { attempted: 0, avgPct: 0 };
      const sumPct = entries.reduce((acc, e) => acc + (e.total ? (e.best / e.total) * 100 : 0), 0);
      return { attempted: entries.length, avgPct: Math.round(sumPct / entries.length) };
    } catch {
      return { attempted: 0, avgPct: 0 };
    }
  }, []);

  const bestWpm = useMemo(() => {
    try { return Number(localStorage.getItem('jcma_best_wpm_v1') || 0); } catch { return 0; }
  }, []);

  const portfolioDone = useMemo(() => {
    try {
      const raw = localStorage.getItem('jcma_portfolio_records_v1');
      if (!raw) return 0;
      const obj = JSON.parse(raw) as Record<string, { completed?: boolean }>;
      return Object.values(obj).filter((r) => r?.completed).length;
    } catch {
      return 0;
    }
  }, []);

  const saveRoster = (next: StudentRecord[]) => {
    setStudents(next);
    try { localStorage.setItem(ROSTER_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const addStudent = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    const item: StudentRecord = {
      id: `stu_${Date.now()}`,
      name: trimmed.slice(0, 60),
      classGroup: newGroup.trim().slice(0, 24) || 'Year 5',
      attendance: 8,
      practicals: 24,
      assignments: 8,
      moduleTests: 16,
      finalExam: 24,
      note: '',
    };
    saveRoster([...students, item]);
    setNewName('');
    if (user && cloudRosterReady) {
      upsertStudentRecord(user.uid, item, true).catch(() => {});
    }
  };

  const updateField = (id: string, field: keyof StudentRecord, val: number | string) => {
    const updatedList = students.map((s) => (s.id === id ? { ...s, [field]: val } : s));
    saveRoster(updatedList);
    if (user && cloudRosterReady) {
      const target = updatedList.find((s) => s.id === id);
      if (target) {
        if (editTimersRef.current[id]) window.clearTimeout(editTimersRef.current[id]);
        editTimersRef.current[id] = window.setTimeout(() => {
          upsertStudentRecord(user.uid, target, false).catch(() => {});
        }, 1200);
      }
    }
  };

  const removeStudent = (id: string) => {
    saveRoster(students.filter((s) => s.id !== id));
    if (selectedReportId === id) setSelectedReportId(null);
    if (user && cloudRosterReady) {
      deleteStudentRecord(user.uid, id).catch(() => {});
    }
  };

  const exportCsv = () => {
    const header = ['Name', 'Class', 'Attendance/10', 'Practicals/30', 'Assignments/10', 'Tests/20', 'FinalExam/30', 'Total/100', 'Grade', 'Remark'];
    const rows = students.map((s) => {
      const total = s.attendance + s.practicals + s.assignments + s.moduleTests + s.finalExam;
      const g = gradeFor(total);
      return [s.name, s.classGroup, s.attendance, s.practicals, s.assignments, s.moduleTests, s.finalExam, total, g.letter, g.remark]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'JCMA_Class_Gradebook.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportMyDataJson = () => {
    const data: Record<string, string | null> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('jcma_')) data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'JCMA_My_Learning_Data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const selectedStudent = students.find((s) => s.id === selectedReportId) || null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-blue-700 mb-1">
            Active Role: {role.toUpperCase()} · Classroom &amp; Progress Hub
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            {role === 'teacher' ? 'Teacher Gradebook & Classroom' : role === 'parent' ? 'Parent Progress Overview' : 'My Learning Dashboard'}
          </h1>
          <p className="mt-2 text-[15px] text-slate-600 max-w-2xl">
            Track live module progress, quiz averages, typing speed, portfolio completion, and continuous-assessment totals (10/30/10/20/30) with CSV export and printable report cards.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCertificates}
          className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
        >
          <Award className="w-4 h-4" />
          Open Certificates
        </button>
      </div>

      {/* Live Learner Progress Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-3xl font-display font-bold text-blue-700 tabular-nums">{readModulesCount}/20</div>
          <div className="text-xs text-slate-600 mt-1">Modules Marked Read</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-3xl font-display font-bold text-emerald-700 tabular-nums">{quizStats.avgPct}%</div>
          <div className="text-xs text-slate-600 mt-1">Avg Best Quiz ({quizStats.attempted} taken)</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-3xl font-display font-bold text-amber-700 tabular-nums">{portfolioDone}/14</div>
          <div className="text-xs text-slate-600 mt-1">Portfolio Projects Done</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="text-3xl font-display font-bold text-slate-900 tabular-nums">{bestWpm} WPM</div>
          <div className="text-xs text-slate-600 mt-1">Best Typing Lab Speed</div>
        </div>
      </section>

      {/* Teacher Roster & Continuous Assessment Gradebook */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Users className="w-5 h-5 text-blue-700" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Class Gradebook (10 / 30 / 10 / 20 / 30 Weighting)
            </h2>
            {user && cloudRosterReady && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold">
                <Cloud className="w-3 h-3" /> Cloud Synced
              </span>
            )}
          </div>
          {students.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV Gradebook
            </button>
          )}
        </div>

        {/* Add Student Bar */}
        <div className="no-print flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Student full name…"
            className="flex-1 min-w-[200px] rounded-lg border border-slate-300 px-3 py-2 text-sm"
            onKeyDown={(e) => e.key === 'Enter' && addStudent()}
          />
          <input
            type="text"
            value={newGroup}
            onChange={(e) => setNewGroup(e.target.value)}
            placeholder="Class group"
            className="w-32 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={addStudent}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Student
          </button>
        </div>

        {students.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center text-sm text-slate-600">
            No students added yet. Enter a student name above to track real continuous-assessment scores, print report cards, and export CSV gradebooks.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                  <th className="px-3 py-2.5 font-semibold">Student</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Class</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Att /10</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Proj /30</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Assg /10</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Test /20</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Exam /30</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Total</th>
                  <th className="px-2 py-2.5 font-semibold text-center">Grade</th>
                  <th className="no-print px-2 py-2.5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {students.map((s) => {
                  const total = s.attendance + s.practicals + s.assignments + s.moduleTests + s.finalExam;
                  const g = gradeFor(total);
                  const numInput = (field: 'attendance' | 'practicals' | 'assignments' | 'moduleTests' | 'finalExam', max: number) => (
                    <input
                      type="number"
                      min={0}
                      max={max}
                      value={s[field]}
                      onChange={(e) => {
                        const n = Math.max(0, Math.min(max, Number(e.target.value) || 0));
                        updateField(s.id, field, n);
                      }}
                      className="w-14 text-center rounded border border-slate-300 px-1 py-1 text-xs tabular-nums"
                    />
                  );
                  return (
                    <tr key={s.id}>
                      <td className="px-3 py-2.5 font-semibold text-slate-900">{s.name}</td>
                      <td className="px-2 py-2.5 text-center text-slate-600">{s.classGroup}</td>
                      <td className="px-2 py-2.5 text-center">{numInput('attendance', 10)}</td>
                      <td className="px-2 py-2.5 text-center">{numInput('practicals', 30)}</td>
                      <td className="px-2 py-2.5 text-center">{numInput('assignments', 10)}</td>
                      <td className="px-2 py-2.5 text-center">{numInput('moduleTests', 20)}</td>
                      <td className="px-2 py-2.5 text-center">{numInput('finalExam', 30)}</td>
                      <td className="px-2 py-2.5 text-center font-bold tabular-nums text-blue-900">{total}</td>
                      <td className="px-2 py-2.5 text-center font-semibold text-emerald-800">{g.letter}</td>
                      <td className="no-print px-2 py-2.5 text-right whitespace-nowrap space-x-2">
                        <button
                          type="button"
                          onClick={() => setSelectedReportId(s.id)}
                          className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          Report
                        </button>
                        <button
                          type="button"
                          onClick={() => removeStudent(s.id)}
                          className="text-slate-400 hover:text-red-600 cursor-pointer"
                          aria-label={`Remove ${s.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Printable Report Card Preview */}
        {selectedStudent && (
          <div className="mt-6 rounded-2xl border-2 border-blue-200 bg-blue-50/40 p-6 print-avoid-break space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-blue-200 pb-4">
              <div>
                <div className="text-xs font-semibold text-blue-700">Junior Computer Mastery Academy · Progress Report Card</div>
                <h3 className="font-display text-2xl font-bold text-slate-900 mt-0.5">{selectedStudent.name}</h3>
                <div className="text-xs text-slate-600">Class: {selectedStudent.classGroup} · Date: {new Date().toISOString().slice(0, 10)}</div>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Report Card
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              <div>Attendance: <strong>{selectedStudent.attendance}/10</strong></div>
              <div>Practicals &amp; Projects: <strong>{selectedStudent.practicals}/30</strong></div>
              <div>Assignments: <strong>{selectedStudent.assignments}/10</strong></div>
              <div>Module Tests: <strong>{selectedStudent.moduleTests}/20</strong></div>
              <div>Final Practical Exam: <strong>{selectedStudent.finalExam}/30</strong></div>
              <div>
                Overall:{' '}
                <strong className="text-blue-900">
                  {selectedStudent.attendance + selectedStudent.practicals + selectedStudent.assignments + selectedStudent.moduleTests + selectedStudent.finalExam}/100 (
                  {gradeFor(selectedStudent.attendance + selectedStudent.practicals + selectedStudent.assignments + selectedStudent.moduleTests + selectedStudent.finalExam).letter})
                </strong>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Teacher Remark / Comment:</label>
              <input
                type="text"
                value={selectedStudent.note}
                onChange={(e) => updateField(selectedStudent.id, 'note', e.target.value)}
                placeholder="Write a personalised remark…"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              />
            </div>
          </div>
        )}
      </section>

      {/* Child Privacy & Data Controls (AADC / GDPR-K / COPPA) */}
      <section className="no-print rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="max-w-xl space-y-1">
          <div className="flex items-center gap-2 font-display font-bold text-emerald-950">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            Privacy &amp; Data Controls (GDPR-K / COPPA / UK Children&apos;s Code)
          </div>
          <p className="text-xs sm:text-sm text-slate-700">
            All scores, rosters, and certificates are stored locally in your browser by default with zero tracking or ads. Export a backup or erase all local records anytime.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportMyDataJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-50 text-emerald-900 text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export My Data
          </button>
          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="px-3.5 py-2 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-700 text-xs font-semibold cursor-pointer"
            >
              Clear Local Data
            </button>
          ) : (
            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onClearAllData();
                  saveRoster([]);
                  setConfirmClear(false);
                }}
                className="px-3 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Erase
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
