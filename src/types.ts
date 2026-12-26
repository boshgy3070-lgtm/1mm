import type { Timestamp } from 'firebase/firestore';

export type ClassName = '1م / أ' | '1م / ب';
export type ParticipantType = 'student' | 'group';
export type SubmissionStatus = 'in_progress' | 'completed';

export const ALLOWED_CLASSES: ClassName[] = ['1م / أ', '1م / ب'];
export const TOTAL_STAGES = 5;
export const TOTAL_QUESTIONS = 85;
export const MAX_SCORE = 85;

export interface SchoolSettings {
  teacherName: string;
  teacherTitle: string;
  schoolName: string;
  subjectName: string;
  journeyTitle: string;
  certificateMessage: string;
  updatedAt?: Timestamp;
}

export const DEFAULT_SCHOOL_SETTINGS: SchoolSettings = {
  teacherName: 'أسماء قيسي',
  teacherTitle: 'معلمة المهارات الرقمية',
  schoolName: 'متوسطة ديجمة',
  subjectName: 'المهارات الرقمية',
  journeyTitle: 'رحلة المهارات الرقمية',
  certificateMessage:
    'تقديرًا لجهودها المتميزة وإتمامها جميع مراحل رحلة المهارات الرقمية (اختبر نفسك) بنجاح واقتدار، مع أطيب التمنيات بدوام التفوق والتميز.',
};

export interface SubmissionRecord {
  id: string;
  studentName: string;
  className: ClassName;
  participantType: ParticipantType;
  status: SubmissionStatus;
  currentStage: number;
  completedStages: number;
  totalStages: number;
  score: number;
  maxScore: number;
  correctCount: number;
  answeredCount: number;
  totalQuestions: number;
  answers: Record<string, string>;
  stageScores: Record<string, number>;
  teacherNote?: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  completedAt?: Timestamp | null;
}

export interface LeaderboardEntry {
  id: string;
  studentName: string;
  className: ClassName;
  participantType: ParticipantType;
  status: SubmissionStatus;
  completedStages: number;
  totalStages: number;
  score: number;
  maxScore: number;
  correctCount: number;
  totalQuestions: number;
  percentage: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  completedAt?: Timestamp | null;
}

export interface TrueFalseItem {
  id: string;
  number: number;
  statement: string;
  correct: 'true' | 'false';
  hint?: string;
}

export interface McqItem {
  id: string;
  number: number;
  prompt: string;
  code?: string;
  options: { value: string; label: string; isCode?: boolean }[];
  correct: string;
}

export interface ConceptBlank {
  id: string;
  label: string;
  correct: string; // word id '1'..'7'
}

export interface ExcelIconItem {
  id: string;
  iconKey: 'comma' | 'percent' | 'currency' | 'increase_dec' | 'decrease_dec';
  shortLabel: string;
  correct: string; // description id '1'..'5'
}

export interface MatchPair {
  id: string;
  shape: 'parallelogram' | 'diamond' | 'oval' | 'rectangle';
  shapeName: string;
  correct: string; // target id
}

export interface OrderItem {
  id: string;
  stepText: string;
  correctOrder: string; // '1'..'4'
}

export interface DataTypeItem {
  id: string;
  valueText: string;
  correct: string; // '1' | '2' | '3'
}

export interface TurtleBlank {
  id: string;
  number: number;
  correct: string;
  options: string[];
  label: string;
}

export interface QuestionBlockBase {
  id: string;
  questionNumber: string; // e.g. 'السؤال الأول'
  pageRef: string; // e.g. 'ص 164'
  title: string;
  instructions: string;
}

export type QuestionBlock =
  | (QuestionBlockBase & { type: 'true_false'; items: TrueFalseItem[] })
  | (QuestionBlockBase & { type: 'mcq'; items: McqItem[] })
  | (QuestionBlockBase & {
      type: 'concept_map';
      wordBank: { value: string; text: string }[];
      blanks: ConceptBlank[];
    })
  | (QuestionBlockBase & {
      type: 'excel_icons';
      descriptions: { value: string; text: string }[];
      items: ExcelIconItem[];
    })
  | (QuestionBlockBase & {
      type: 'flowchart_match';
      targets: { value: string; text: string }[];
      items: MatchPair[];
    })
  | (QuestionBlockBase & { type: 'sequence_order'; items: OrderItem[] })
  | (QuestionBlockBase & {
      type: 'python_types';
      types: { value: string; text: string }[];
      items: DataTypeItem[];
    })
  | (QuestionBlockBase & { type: 'turtle_code'; blanks: TurtleBlank[] });

export interface StageDefinition {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  pages: string;
  questions: QuestionBlock[];
  totalItems: number;
}
