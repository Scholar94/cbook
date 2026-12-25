import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { LocaleCode, PrintEdition, UserRole } from '../data/i18n';
import { db, handleFirestoreError, OperationType } from './firebase';

// Blueprint-synchronized validation constants
export const DISPLAY_NAME_MAX = 80;
export const STUDENT_NAME_MAX = 60;
export const CLASS_GROUP_MAX = 24;
export const NOTE_MAX = 200;
export const INSTITUTION_MAX = 100;
export const CERT_NO_MAX = 40;
export const MAX_MODULES = 25;
export const MAX_WPM = 300;
export const VERIFY_CODE_RE = /^JCMA-L[1-4]-[A-F0-9]{6}$/;
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const VALID_ID_RE = /^[a-zA-Z0-9_\-]+$/;

const VALID_LOCALES: LocaleCode[] = ['en-GB', 'en-US', 'fr', 'es', 'yo', 'ar'];
const VALID_ROLES: UserRole[] = ['student', 'teacher', 'parent'];
const VALID_EDITIONS: PrintEdition[] = ['student', 'teacher'];

function clampNum(val: number, min: number, max: number): number {
  const n = Number.isFinite(val) ? val : min;
  return Math.max(min, Math.min(max, Math.round(n * 100) / 100));
}

function clampStr(val: string, max: number, fallback = ''): string {
  const s = String(val ?? '').trim();
  return (s || fallback).slice(0, max);
}

export interface CloudUserProfile {
  uid: string;
  displayName: string;
  role: UserRole;
  localeCode: LocaleCode;
  printEdition: PrintEdition;
}

export interface CloudLearningProgress {
  readModules: string[];
  quizScores: Record<string, { best: number; total: number }>;
  bestWpm: number;
}

export interface CloudStudentRecord {
  id: string;
  name: string;
  classGroup: string;
  attendance: number;
  practicals: number;
  assignments: number;
  moduleTests: number;
  finalExam: number;
  note: string;
}

export interface CloudCertificateRecord {
  verifyCode: string;
  studentName: string;
  institution: string;
  instructor: string;
  level: number;
  certNo: string;
  dateStr: string;
}

export async function ensureUserProfile(
  user: User,
  prefs: { role: UserRole; localeCode: LocaleCode; printEdition: PrintEdition }
): Promise<CloudUserProfile | null> {
  if (!user.uid || !VALID_ID_RE.test(user.uid)) return null;
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const safeRole: UserRole = VALID_ROLES.includes(prefs.role) ? prefs.role : 'student';
  const safeLocale: LocaleCode = VALID_LOCALES.includes(prefs.localeCode) ? prefs.localeCode : 'en-GB';
  const safeEdition: PrintEdition = VALID_EDITIONS.includes(prefs.printEdition) ? prefs.printEdition : 'teacher';
  const safeName = clampStr(user.displayName || 'Learner', DISPLAY_NAME_MAX, 'Learner');

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        displayName: safeName,
        role: safeRole,
        localeCode: safeLocale,
        printEdition: safeEdition,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return {
        uid: user.uid,
        displayName: safeName,
        role: safeRole,
        localeCode: safeLocale,
        printEdition: safeEdition,
      };
    }
    const data = snap.data();
    return {
      uid: user.uid,
      displayName: clampStr(data.displayName || safeName, DISPLAY_NAME_MAX, safeName),
      role: VALID_ROLES.includes(data.role) ? data.role : safeRole,
      localeCode: VALID_LOCALES.includes(data.localeCode) ? data.localeCode : safeLocale,
      printEdition: VALID_EDITIONS.includes(data.printEdition) ? data.printEdition : safeEdition,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserPreferences(
  uid: string,
  prefs: { displayName: string; role: UserRole; localeCode: LocaleCode; printEdition: PrintEdition }
): Promise<void> {
  if (!uid || !VALID_ID_RE.test(uid)) return;
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    await updateDoc(ref, {
      displayName: clampStr(prefs.displayName, DISPLAY_NAME_MAX, 'Learner'),
      role: VALID_ROLES.includes(prefs.role) ? prefs.role : 'student',
      localeCode: VALID_LOCALES.includes(prefs.localeCode) ? prefs.localeCode : 'en-GB',
      printEdition: VALID_EDITIONS.includes(prefs.printEdition) ? prefs.printEdition : 'teacher',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function loadLearningProgress(uid: string): Promise<CloudLearningProgress | null> {
  if (!uid || !VALID_ID_RE.test(uid)) return null;
  const path = `users/${uid}/progress/state`;
  try {
    const snap = await getDoc(doc(db, 'users', uid, 'progress', 'state'));
    if (!snap.exists()) return null;
    const data = snap.data();
    const readModules = Array.isArray(data.readModules)
      ? data.readModules.filter((x): x is string => typeof x === 'string' && x.length <= 24).slice(0, MAX_MODULES)
      : [];
    const quizScores =
      data.quizScores && typeof data.quizScores === 'object' && !Array.isArray(data.quizScores)
        ? (data.quizScores as Record<string, { best: number; total: number }>)
        : {};
    const bestWpm = clampNum(Number(data.bestWpm || 0), 0, MAX_WPM);
    return { readModules, quizScores, bestWpm };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveLearningProgress(
  uid: string,
  progress: CloudLearningProgress
): Promise<void> {
  if (!uid || !VALID_ID_RE.test(uid)) return;
  const path = `users/${uid}/progress/state`;
  const ref = doc(db, 'users', uid, 'progress', 'state');

  const safeModules = progress.readModules
    .filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 24)
    .slice(0, MAX_MODULES);

  const safeScores: Record<string, { best: number; total: number }> = {};
  Object.entries(progress.quizScores || {})
    .slice(0, MAX_MODULES)
    .forEach(([k, v]) => {
      if (k && k.length <= 24 && v && typeof v === 'object') {
        safeScores[k] = {
          best: clampNum(Number(v.best || 0), 0, 100),
          total: clampNum(Number(v.total || 10), 1, 100),
        };
      }
    });

  const payload = {
    ownerId: uid,
    readModules: safeModules,
    quizScores: safeScores,
    bestWpm: clampNum(progress.bestWpm, 0, MAX_WPM),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, payload);
    } else {
      await updateDoc(ref, {
        readModules: safeModules,
        quizScores: safeScores,
        bestWpm: payload.bestWpm,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function loadClassroomRoster(uid: string): Promise<CloudStudentRecord[]> {
  if (!uid || !VALID_ID_RE.test(uid)) return [];
  const path = `users/${uid}/students`;
  try {
    const q = query(
      collection(db, 'users', uid, 'students'),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: clampStr(data.name || 'Student', STUDENT_NAME_MAX, 'Student'),
        classGroup: clampStr(data.classGroup || 'Year 5', CLASS_GROUP_MAX, 'Year 5'),
        attendance: clampNum(Number(data.attendance || 0), 0, 10),
        practicals: clampNum(Number(data.practicals || 0), 0, 30),
        assignments: clampNum(Number(data.assignments || 0), 0, 10),
        moduleTests: clampNum(Number(data.moduleTests || 0), 0, 20),
        finalExam: clampNum(Number(data.finalExam || 0), 0, 30),
        note: clampStr(data.note || '', NOTE_MAX, ''),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertStudentRecord(
  uid: string,
  student: CloudStudentRecord,
  isNew: boolean
): Promise<void> {
  if (!uid || !VALID_ID_RE.test(uid) || !VALID_ID_RE.test(student.id)) return;
  const path = `users/${uid}/students/${student.id}`;
  const ref = doc(db, 'users', uid, 'students', student.id);

  const safeFields = {
    name: clampStr(student.name, STUDENT_NAME_MAX, 'Student'),
    classGroup: clampStr(student.classGroup, CLASS_GROUP_MAX, 'Year 5'),
    attendance: clampNum(student.attendance, 0, 10),
    practicals: clampNum(student.practicals, 0, 30),
    assignments: clampNum(student.assignments, 0, 10),
    moduleTests: clampNum(student.moduleTests, 0, 20),
    finalExam: clampNum(student.finalExam, 0, 30),
    note: clampStr(student.note, NOTE_MAX, ''),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(ref, {
        ownerId: uid,
        ...safeFields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, safeFields);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function deleteStudentRecord(uid: string, studentId: string): Promise<void> {
  if (!uid || !VALID_ID_RE.test(uid) || !VALID_ID_RE.test(studentId)) return;
  const path = `users/${uid}/students/${studentId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'students', studentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function registerVerifiedCertificate(
  uid: string,
  cert: CloudCertificateRecord
): Promise<void> {
  const code = cert.verifyCode.trim().toUpperCase();
  if (!uid || !VALID_ID_RE.test(uid) || !VERIFY_CODE_RE.test(code)) {
    throw new Error('Invalid certificate verification code format.');
  }
  const safeDate = DATE_RE.test(cert.dateStr)
    ? cert.dateStr
    : new Date().toISOString().slice(0, 10);
  const path = `certificates/${code}`;
  try {
    await setDoc(doc(db, 'certificates', code), {
      ownerId: uid,
      verifyCode: code,
      studentName: clampStr(cert.studentName, DISPLAY_NAME_MAX, 'Learner'),
      institution: clampStr(cert.institution, INSTITUTION_MAX, 'Junior Computer Mastery Academy'),
      instructor: clampStr(cert.instructor, DISPLAY_NAME_MAX, ''),
      level: clampNum(Math.round(cert.level), 1, 4),
      certNo: clampStr(cert.certNo, CERT_NO_MAX, 'JCMA-001'),
      dateStr: safeDate,
      issuedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function lookupVerifiedCertificate(
  verifyCode: string
): Promise<CloudCertificateRecord | null> {
  const code = verifyCode.trim().toUpperCase();
  if (!VERIFY_CODE_RE.test(code)) return null;
  const path = `certificates/${code}`;
  try {
    const snap = await getDoc(doc(db, 'certificates', code));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      verifyCode: String(d.verifyCode || code),
      studentName: String(d.studentName || ''),
      institution: String(d.institution || ''),
      instructor: String(d.instructor || ''),
      level: Number(d.level || 1),
      certNo: String(d.certNo || ''),
      dateStr: String(d.dateStr || ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}
