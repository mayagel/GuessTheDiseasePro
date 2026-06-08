import type {
  AbcdeLetter,
  AskedQuestion,
  Scenario,
  ScoreBreakdown,
  UserSubmission,
} from '../types';
import { getAllQuestions, matchTreatmentOrDiagnosis } from './questionMatcher';

const ABCDE_ORDER: AbcdeLetter[] = ['A', 'B', 'C', 'D', 'E'];

const WEIGHTS = {
  treatment: 0.4,
  questions: 0.3,
  abcdeOrder: 0.2,
  speed: 0.1,
};

function getRelevantQuestions(scenario: Scenario) {
  const abcde = ABCDE_ORDER.flatMap((l) => scenario.abcdeQuestions[l]);
  return {
    disease: scenario.diseaseQuestions,
    abcde,
    general: scenario.generalQuestions,
    all: getAllQuestions(scenario),
  };
}

function evaluateAbcdeOrder(asked: AskedQuestion[]): {
  score: number;
  issues: string[];
  order: AbcdeLetter[];
} {
  const abcdeAsked = asked
    .filter((a) => ABCDE_ORDER.includes(a.category as AbcdeLetter))
    .map((a) => a.category as AbcdeLetter);

  const uniqueOrder: AbcdeLetter[] = [];
  for (const letter of abcdeAsked) {
    if (!uniqueOrder.includes(letter)) {
      uniqueOrder.push(letter);
    }
  }

  const issues: string[] = [];
  if (uniqueOrder.length === 0) {
    issues.push('לא ביצעת הערכת ABCDE כלל');
    return { score: 0, issues, order: uniqueOrder };
  }

  let orderScore = 100;
  for (let i = 1; i < uniqueOrder.length; i++) {
    const prevIdx = ABCDE_ORDER.indexOf(uniqueOrder[i - 1]);
    const currIdx = ABCDE_ORDER.indexOf(uniqueOrder[i]);
    if (currIdx < prevIdx) {
      orderScore -= 25;
      issues.push(
        `שאלת על ${uniqueOrder[i]} לפני ${uniqueOrder[i - 1]} – יש לעבור לפי סדר A→B→C→D→E`
      );
    }
  }

  const missing = ABCDE_ORDER.filter((l) => !uniqueOrder.includes(l));
  for (const m of missing) {
    orderScore -= 12;
    issues.push(`לא בדקת את שלב ${m} (${getAbcdeLabel(m)})`);
  }

  return { score: Math.max(0, orderScore), issues, order: uniqueOrder };
}

function getAbcdeLabel(letter: AbcdeLetter): string {
  const labels: Record<AbcdeLetter, string> = {
    A: 'Airway - נתיב אוויר',
    B: 'Breathing - נשימה',
    C: 'Circulation - מחזור דם',
    D: 'Disability - הכרה/נוירו',
    E: 'Exposure - הפשטה',
  };
  return labels[letter];
}

function evaluateQuestions(
  scenario: Scenario,
  asked: AskedQuestion[]
): { score: number; missed: import('../types').Question[] } {
  const { disease, abcde, general } = getRelevantQuestions(scenario);
  const askedIds = new Set(asked.map((a) => a.questionId));

  const diseaseWeight = 0.5;
  const abcdeWeight = 0.35;
  const generalWeight = 0.15;

  const diseaseAsked = disease.filter((q) => askedIds.has(q.id)).length;
  const abcdeAsked = abcde.filter((q) => askedIds.has(q.id)).length;
  const generalAsked = general.filter((q) => askedIds.has(q.id)).length;

  const diseaseScore =
    disease.length > 0 ? (diseaseAsked / disease.length) * 100 : 100;
  const abcdeScore = abcde.length > 0 ? (abcdeAsked / abcde.length) * 100 : 100;
  const generalScore =
    general.length > 0 ? (generalAsked / general.length) * 100 : 100;

  const score =
    diseaseScore * diseaseWeight +
    abcdeScore * abcdeWeight +
    generalScore * generalWeight;

  const missed = [
    ...disease.filter((q) => !askedIds.has(q.id)),
    ...abcde.filter((q) => !askedIds.has(q.id)),
    ...general.filter((q) => !askedIds.has(q.id)),
  ];

  return { score, missed };
}

function evaluateTreatment(
  scenario: Scenario,
  submission: UserSubmission | null
): { score: number; correct: boolean; feedback: string[] } {
  if (!submission?.treatment.trim()) {
    return {
      score: 0,
      correct: false,
      feedback: ['לא הזנת טיפול. הטיפול הנכון כולל: ' + scenario.correctTreatments.map((t) => t.label).join(', ')],
    };
  }

  const feedback: string[] = [];
  let correctCount = 0;

  for (const wrong of scenario.incorrectTreatments) {
    const { matched } = matchTreatmentOrDiagnosis(submission.treatment, [wrong]);
    if (matched) {
      feedback.push(
        wrong.feedback ||
          `נתת ${wrong.label} – זה לא הטיפול הנכון למקרה זה.`
      );
      return { score: 0, correct: false, feedback };
    }
  }

  for (const correct of scenario.correctTreatments) {
    const { matched } = matchTreatmentOrDiagnosis(submission.treatment, [correct]);
    if (matched) correctCount++;
  }

  const ratio = correctCount / scenario.correctTreatments.length;
  const correct = ratio >= 0.5 && feedback.length === 0;

  if (!correct) {
    feedback.push(
      `הטיפול שלך לא מספיק מדויק. היה עליך: ${scenario.correctTreatments.map((t) => t.label).join('; ')}`
    );
  }

  return { score: Math.round(ratio * 100), correct, feedback };
}

function evaluateDiagnosis(
  scenario: Scenario,
  submission: UserSubmission | null
): { correct: boolean; feedback: string } {
  if (!submission?.diagnosis.trim()) {
    return {
      correct: false,
      feedback: `לא הזנת אבחנה. האבחנה הנכונה: ${scenario.correctDiagnosis.label}`,
    };
  }

  const { matched, option } = matchTreatmentOrDiagnosis(submission.diagnosis, [
    scenario.correctDiagnosis,
    ...scenario.alternativeDiagnoses,
  ]);

  if (!matched) {
    return {
      correct: false,
      feedback: `האבחנה שלך לא זוהתה. האבחנה הנכונה: ${scenario.correctDiagnosis.label}. ${
        scenario.correctDiagnosis.feedback || ''
      }`,
    };
  }

  if (option?.isCorrect) {
    return { correct: true, feedback: '' };
  }

  return {
    correct: false,
    feedback:
      option?.feedback ||
      `אבחנת ${option?.label} – לא נכון. האבחנה הנכונה: ${scenario.correctDiagnosis.label}`,
  };
}

function evaluateSpeed(
  scenario: Scenario,
  startTime: number,
  endTime: number
): number {
  const elapsedMinutes = (endTime - startTime) / 60000;
  const limit = scenario.timeLimitMinutes;

  if (elapsedMinutes <= limit * 0.5) return 100;
  if (elapsedMinutes <= limit * 0.75) return 85;
  if (elapsedMinutes <= limit) return 70;
  if (elapsedMinutes <= limit * 1.25) return 50;
  return 30;
}

export function calculateScore(
  scenario: Scenario,
  asked: AskedQuestion[],
  submission: UserSubmission | null,
  startTime: number,
  endTime: number
): ScoreBreakdown {
  const treatment = evaluateTreatment(scenario, submission);
  const diagnosis = evaluateDiagnosis(scenario, submission);
  const questions = evaluateQuestions(scenario, asked);
  const abcde = evaluateAbcdeOrder(asked);
  const speedScore = evaluateSpeed(scenario, startTime, endTime);

  const total = Math.round(
    treatment.score * WEIGHTS.treatment +
      questions.score * WEIGHTS.questions +
      abcde.score * WEIGHTS.abcdeOrder +
      speedScore * WEIGHTS.speed
  );

  const passed =
    treatment.correct &&
    diagnosis.correct &&
    questions.score >= 60 &&
    abcde.score >= 50 &&
    total >= scenario.passThreshold;

  const diagnosisFeedback: string[] = [];
  if (!diagnosis.correct && diagnosis.feedback) {
    diagnosisFeedback.push(diagnosis.feedback);
  }

  return {
    total,
    treatmentScore: Math.round(treatment.score),
    questionsScore: Math.round(questions.score),
    abcdeOrderScore: Math.round(abcde.score),
    speedScore,
    passed,
    treatmentCorrect: treatment.correct,
    diagnosisCorrect: diagnosis.correct,
    missedQuestions: questions.missed,
    abcdeOrderIssues: abcde.issues,
    treatmentFeedback: treatment.feedback,
    diagnosisFeedback: diagnosisFeedback,
    askedInOrder: abcde.order,
  };
}

export function sortMissedQuestions(
  missed: import('../types').Question[]
): import('../types').Question[] {
  const order: Record<string, number> = {
    disease: 0,
    A: 1,
    B: 2,
    C: 3,
    D: 4,
    E: 5,
    general: 6,
  };
  return [...missed].sort(
    (a, b) => (order[a.category] ?? 99) - (order[b.category] ?? 99)
  );
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    general: 'שאלות כלליות',
    disease: 'שאלות רלוונטיות למחלה',
    A: 'A - נתיב אוויר',
    B: 'B - נשימה',
    C: 'C - מחזור דם',
    D: 'D - הכרה/נוירו',
    E: 'E - הפשטה',
  };
  return labels[category] || category;
}
