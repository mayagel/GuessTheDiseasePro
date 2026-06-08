import type { Question, Scenario } from '../types';

const QUESTION_PREFIXES = [
  /^האם\s+יש\s+/,
  /^האם\s+/,
  /^מה\s+/,
  /^איך\s+/,
  /^מתי\s+/,
  /^למה\s+/,
  /^כמה\s+/,
  /^יש\s+/,
  /^בדיקת\s+/,
  /^בדיקה\s+של\s+/,
  /^בדיקה\s+/,
  /^בדוק\s+/,
  /^תבדוק\s+/,
  /^תבדק\s+/,
  /^אבדוק\s+/,
  /^לבדוק\s+/,
  /^האם\s+היא\s+/,
  /^האם\s+הוא\s+/,
  /^האם\s+המטופל\s+/,
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/['"״׳]/g, '')
    .replace(/[?!.,;:'"()[\]{}]/g, '')
    .replace(/\s+/g, ' ');
}

function stripQuestionPrefixes(text: string): string {
  let result = text;
  let changed = true;
  while (changed) {
    changed = false;
    for (const pattern of QUESTION_PREFIXES) {
      const next = result.replace(pattern, '');
      if (next !== result) {
        result = next;
        changed = true;
      }
    }
  }
  return result.trim();
}

function getTokens(text: string): string[] {
  return text.split(/\s+/).filter((t) => t.length > 0);
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = i;
    for (let j = 1; j <= b.length; j++) {
      const val =
        a[i - 1] === b[j - 1]
          ? row[j - 1]
          : Math.min(row[j - 1], row[j], prev) + 1;
      row[j - 1] = prev;
      prev = val;
    }
    row[b.length] = prev;
  }
  return row[b.length];
}

function fuzzyTokenMatch(token: string, keyword: string): boolean {
  if (!token || !keyword) return false;
  if (token === keyword) return true;
  if (token.includes(keyword) || keyword.includes(token)) return true;

  const minLen = Math.min(token.length, keyword.length);
  if (minLen >= 3) {
    const sharedPrefix = Math.min(3, minLen);
    if (token.slice(0, sharedPrefix) === keyword.slice(0, sharedPrefix)) {
      return true;
    }
  }

  if (minLen >= 4) {
    const maxDist = minLen <= 5 ? 1 : 2;
    if (levenshtein(token, keyword) <= maxDist) return true;
  }

  return false;
}

function scoreQuestionMatch(
  userNorm: string,
  userStripped: string,
  tokens: string[],
  question: Question
): number {
  let best = 0;

  const qTextNorm = normalize(question.text);
  const qTokens = getTokens(qTextNorm);

  for (const keyword of question.keywords) {
    const nk = normalize(keyword);
    if (!nk) continue;

    if (userNorm === nk || userStripped === nk) {
      best = Math.max(best, nk.length + 20);
      continue;
    }

    if (userNorm.includes(nk) || nk.includes(userNorm)) {
      best = Math.max(best, nk.length + 10);
    }

    if (userStripped && userStripped !== userNorm) {
      if (userStripped.includes(nk) || nk.includes(userStripped)) {
        best = Math.max(best, nk.length + 12);
      }
    }

    for (const token of tokens) {
      if (fuzzyTokenMatch(token, nk)) {
        const bonus = token === nk ? 15 : 8;
        best = Math.max(best, nk.length + bonus);
      }
    }
  }

  if (userNorm.includes(qTextNorm) || qTextNorm.includes(userStripped)) {
    best = Math.max(best, qTextNorm.length + 8);
  }

  for (const qt of qTokens) {
    if (qt.length < 2) continue;
    for (const token of tokens) {
      if (fuzzyTokenMatch(token, qt)) {
        best = Math.max(best, qt.length + 6);
      }
    }
    if (userStripped === qt || userNorm.includes(qt)) {
      best = Math.max(best, qt.length + 5);
    }
  }

  if (question.category === 'disease') {
    best += 2;
  }

  return best;
}

export function matchQuestion(
  userInput: string,
  questions: Question[]
): Question | null {
  const userNorm = normalize(userInput);
  if (!userNorm) return null;

  const userStripped = stripQuestionPrefixes(userNorm);
  const tokens = getTokens(userNorm);

  if (userStripped && userStripped !== userNorm) {
    tokens.push(...getTokens(userStripped));
  }

  const uniqueTokens = [...new Set(tokens)];

  let bestMatch: Question | null = null;
  let bestScore = 0;

  for (const q of questions) {
    const score = scoreQuestionMatch(
      userNorm,
      userStripped,
      uniqueTokens,
      q
    );
    if (score > bestScore) {
      bestScore = score;
      bestMatch = q;
    }
  }

  const MIN_SCORE = 4;
  return bestScore >= MIN_SCORE ? bestMatch : null;
}

export function getAllQuestions(scenario: Scenario): Question[] {
  const abcde = Object.values(scenario.abcdeQuestions).flat();
  return [...scenario.generalQuestions, ...abcde, ...scenario.diseaseQuestions];
}

export function matchTreatmentOrDiagnosis(
  userInput: string,
  options: { keywords: string[]; label: string; isCorrect: boolean; feedback?: string }[]
): { matched: boolean; option: (typeof options)[0] | null } {
  const normalized = normalize(userInput);
  if (!normalized) return { matched: false, option: null };

  for (const opt of options) {
    for (const kw of opt.keywords) {
      if (normalized.includes(normalize(kw))) {
        return { matched: true, option: opt };
      }
    }
    if (normalized.includes(normalize(opt.label))) {
      return { matched: true, option: opt };
    }
  }

  return { matched: false, option: null };
}
