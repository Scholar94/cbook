export type CalloutVariant =
  | 'did-you-know'
  | 'vocabulary'
  | 'think'
  | 'practise'
  | 'challenge'
  | 'mistake'
  | 'real-life'
  | 'revision'
  | 'project'
  | 'guidance'
  | 'warning'
  | 'note';

export type DiagramId =
  | 'ipo-cycle'
  | 'desktop-hardware'
  | 'computer-ports'
  | 'mouse-guide'
  | 'keyboard-zones'
  | 'home-row'
  | 'windows-desktop'
  | 'folder-tree'
  | 'paint-interface'
  | 'word-interface'
  | 'excel-interface'
  | 'excel-chart'
  | 'powerpoint-interface'
  | 'browser-anatomy'
  | 'email-window'
  | 'network-lan-wan'
  | 'scratch-blocks'
  | 'css-box-model'
  | 'python-flow'
  | 'ai-pipeline'
  | 'computer-generations';

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'steps'; title?: string; items: { step: string; result?: string }[] }
  | { type: 'callout'; variant: CalloutVariant; title: string; items: string[] }
  | { type: 'vocab'; terms: { term: string; meaning: string }[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'code'; language: 'html' | 'css' | 'python' | 'text' | 'excel'; title?: string; code: string; explanation?: string[] }
  | { type: 'diagram'; id: DiagramId; caption: string; label?: string }
  | { type: 'html-preview'; title: string; html: string; css?: string };

export interface ChapterData {
  id: string;
  number: string;
  title: string;
  blocks: ContentBlock[];
}

export interface MCQQuestion {
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface ShortAnswerQuestion {
  question: string;
  answer: string;
}

export interface ModuleAssessment {
  mcqs: MCQQuestion[];
  shortAnswers: ShortAnswerQuestion[];
  practicalTasks: string[];
  assignment: string;
  moduleTestTitle: string;
  moduleTestQuestions: string[];
  markingGuide: string[];
}

export interface ModuleData {
  id: string;
  number: number;
  partNumber: number;
  title: string;
  duration: string;
  level: 'Beginner' | 'Developing' | 'Intermediate' | 'Advanced Junior';
  introduction: string;
  objectives: string[];
  chapters: ChapterData[];
  assessment: ModuleAssessment;
  summary: string;
  keyPoints: string[];
}

export interface WeekSchedule {
  week: number;
  module: string;
  topic: string;
  monday: string;
  wednesday: string;
  friday: string;
  assignment: string;
  outcome: string;
}

export interface ProjectPortfolioItem {
  id: number;
  title: string;
  moduleRef: string;
  level: string;
  objectives: string[];
  tools: string[];
  materials: string[];
  instructions: string;
  procedure: string[];
  expectedOutput: string;
  criteria: { label: string; marks: number }[];
  markingGuide: string[];
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}
