export type LocaleCode = 'en-GB' | 'en-US' | 'fr' | 'es' | 'yo' | 'ar';
export type UserRole = 'student' | 'teacher' | 'parent';
export type PrintEdition = 'student' | 'teacher';

export interface LocalePack {
  code: LocaleCode;
  label: string;
  dir: 'ltr' | 'rtl';
  brand: string;
  navTextbook: string;
  navLabs: string;
  navStandards: string;
  navTeacher: string;
  navExams: string;
  searchPlaceholder: string;
  printBtn: string;
  readAloud: string;
  pause: string;
  stop: string;
  tocTitle: string;
  roleStudent: string;
  roleTeacher: string;
  roleParent: string;
  editionStudent: string;
  editionTeacher: string;
  startModule1: string;
  fullBookPrint: string;
  installApp: string;
}

export const LOCALES: Record<LocaleCode, LocalePack> = {
  'en-GB': {
    code: 'en-GB',
    label: 'English (UK)',
    dir: 'ltr',
    brand: 'Junior Computer Mastery',
    navTextbook: 'Textbook',
    navLabs: 'Labs',
    navStandards: 'Standards',
    navTeacher: 'Classroom',
    navExams: 'Exams',
    searchPlaceholder: 'Search modules, terms, projects…',
    printBtn: 'Print',
    readAloud: 'Read Aloud',
    pause: 'Pause',
    stop: 'Stop',
    tocTitle: 'Table of Contents',
    roleStudent: 'Student',
    roleTeacher: 'Teacher',
    roleParent: 'Parent',
    editionStudent: 'Student Workbook',
    editionTeacher: 'Teacher Answer Edition',
    startModule1: 'Start Module 1',
    fullBookPrint: 'Full Book Print View',
    installApp: 'Install App',
  },
  'en-US': {
    code: 'en-US',
    label: 'English (US)',
    dir: 'ltr',
    brand: 'Junior Computer Mastery',
    navTextbook: 'Textbook',
    navLabs: 'Labs',
    navStandards: 'Standards',
    navTeacher: 'Classroom',
    navExams: 'Exams',
    searchPlaceholder: 'Search modules, terms, projects…',
    printBtn: 'Print',
    readAloud: 'Read Aloud',
    pause: 'Pause',
    stop: 'Stop',
    tocTitle: 'Table of Contents',
    roleStudent: 'Student',
    roleTeacher: 'Teacher',
    roleParent: 'Parent',
    editionStudent: 'Student Workbook',
    editionTeacher: 'Teacher Answer Edition',
    startModule1: 'Start Module 1',
    fullBookPrint: 'Full Book Print View',
    installApp: 'Install App',
  },
  fr: {
    code: 'fr',
    label: 'Français',
    dir: 'ltr',
    brand: 'Académie Informatique Junior',
    navTextbook: 'Manuel',
    navLabs: 'Ateliers',
    navStandards: 'Normes',
    navTeacher: 'Classe',
    navExams: 'Examens',
    searchPlaceholder: 'Rechercher modules, termes, projets…',
    printBtn: 'Imprimer',
    readAloud: 'Lire à haute voix',
    pause: 'Pause',
    stop: 'Arrêter',
    tocTitle: 'Table des matières',
    roleStudent: 'Élève',
    roleTeacher: 'Enseignant',
    roleParent: 'Parent',
    editionStudent: 'Cahier élève',
    editionTeacher: 'Édition corrigée',
    startModule1: 'Commencer le Module 1',
    fullBookPrint: 'Imprimer tout le livre',
    installApp: 'Installer',
  },
  es: {
    code: 'es',
    label: 'Español',
    dir: 'ltr',
    brand: 'Academia Informática Junior',
    navTextbook: 'Libro',
    navLabs: 'Laboratorios',
    navStandards: 'Estándares',
    navTeacher: 'Aula',
    navExams: 'Exámenes',
    searchPlaceholder: 'Buscar módulos, términos, proyectos…',
    printBtn: 'Imprimir',
    readAloud: 'Leer en voz alta',
    pause: 'Pausa',
    stop: 'Detener',
    tocTitle: 'Índice',
    roleStudent: 'Estudiante',
    roleTeacher: 'Docente',
    roleParent: 'Padre/Madre',
    editionStudent: 'Cuaderno estudiante',
    editionTeacher: 'Edición docente',
    startModule1: 'Comenzar Módulo 1',
    fullBookPrint: 'Vista de impresión completa',
    installApp: 'Instalar',
  },
  yo: {
    code: 'yo',
    label: 'Yorùbá',
    dir: 'ltr',
    brand: 'Akẹ́kọ̀ọ́ Kọ̀mpútà Kékeré',
    navTextbook: 'Ìwé',
    navLabs: 'Ìdánwò',
    navStandards: 'Ìwọ̀n Àgbáyé',
    navTeacher: 'Kíláàsì',
    navExams: 'Àyẹ̀wò',
    searchPlaceholder: 'Wá ẹ̀kọ́, ọ̀rọ̀, iṣẹ́…',
    printBtn: 'Tẹ̀ jáde',
    readAloud: 'Ka sókè',
    pause: 'Dúró díẹ̀',
    stop: 'Dúró',
    tocTitle: 'Àkóónú',
    roleStudent: 'Akẹ́kọ̀ọ́',
    roleTeacher: 'Olùkọ́',
    roleParent: 'Òbí',
    editionStudent: 'Ìwé Akẹ́kọ̀ọ́',
    editionTeacher: 'Ìwé Ìdáhùn Olùkọ́',
    startModule1: 'Bẹ̀rẹ̀ Ẹ̀kọ́ 1',
    fullBookPrint: 'Tẹ̀ gbogbo ìwé jáde',
    installApp: 'Fi sori ẹ̀rọ',
  },
  ar: {
    code: 'ar',
    label: 'العربية',
    dir: 'rtl',
    brand: 'أكاديمية الحاسوب للناشئين',
    navTextbook: 'الكتاب',
    navLabs: 'المختبرات',
    navStandards: 'المعايير',
    navTeacher: 'الفصل',
    navExams: 'الاختبارات',
    searchPlaceholder: 'ابحث في الوحدات والمصطلحات والمشاريع…',
    printBtn: 'طباعة',
    readAloud: 'اقرأ بصوت عالٍ',
    pause: 'إيقاف مؤقت',
    stop: 'إيقاف',
    tocTitle: 'فهرس المحتويات',
    roleStudent: 'طالب',
    roleTeacher: 'معلم',
    roleParent: 'ولي أمر',
    editionStudent: 'نسخة الطالب',
    editionTeacher: 'نسخة المعلم مع الإجابات',
    startModule1: 'ابدأ الوحدة 1',
    fullBookPrint: 'عرض الطباعة الكاملة',
    installApp: 'تثبيت التطبيق',
  },
};
