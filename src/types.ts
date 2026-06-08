export type AbcdeLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type QuestionCategory = 'general' | AbcdeLetter | 'disease';

export interface Question {
  id: string;
  text: string;
  keywords: string[];
  category: QuestionCategory;
  answer: string;
}

export interface TreatmentOption {
  keywords: string[];
  label: string;
  isCorrect: boolean;
  feedback?: string;
}

export interface DiagnosisOption {
  keywords: string[];
  label: string;
  isCorrect: boolean;
  feedback?: string;
}

export interface Scenario {
  id: string;
  title: string;
  dispatch: string;
  sceneDescription: string;
  patientPresentation: string;
  environmentClues: string[];
  correctDiagnosis: DiagnosisOption;
  alternativeDiagnoses: DiagnosisOption[];
  correctTreatments: TreatmentOption[];
  incorrectTreatments: TreatmentOption[];
  evacuation: string;
  generalQuestions: Question[];
  abcdeQuestions: Record<AbcdeLetter, Question[]>;
  diseaseQuestions: Question[];
  timeLimitMinutes: number;
  passThreshold: number;
}

export interface AskedQuestion {
  questionId: string;
  userText: string;
  timestamp: number;
  category: QuestionCategory;
}

export interface UserSubmission {
  diagnosis: string;
  treatment: string;
  timestamp: number;
}

export interface ScoreBreakdown {
  total: number;
  treatmentScore: number;
  questionsScore: number;
  abcdeOrderScore: number;
  speedScore: number;
  passed: boolean;
  treatmentCorrect: boolean;
  diagnosisCorrect: boolean;
  missedQuestions: Question[];
  abcdeOrderIssues: string[];
  treatmentFeedback: string[];
  diagnosisFeedback: string[];
  askedInOrder: AbcdeLetter[];
}

export type GamePhase = 'home' | 'scenario' | 'assessment' | 'results';
