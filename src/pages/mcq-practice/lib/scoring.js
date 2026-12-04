// Scoring and answer-key parsing. Pure functions only.
import { OPTION_LETTERS, buildQuestions } from "./exam.js";

const emptyTally = () => ({ right: 0, wrong: 0, skipped: 0, gained: 0, lost: 0, max: 0 });

/** 'right' | 'wrong' | 'skipped' | 'unkeyed' for one question. */
export function questionStatus(attempt, index) {
  const correct = attempt.key?.[index];
  const mine = attempt.answers[index];
  if (!correct) return "unkeyed";
  if (correct === "*") return "right"; // bonus question: marks to everyone
  if (!mine) return "skipped";
  return mine === correct ? "right" : "wrong";
}

/**
 * Scores a submitted attempt.
 * - right: + marks; wrong: − marks × negativePercent; blank: 0
 * - key '*' = bonus (everyone gets the marks)
 * - questions without a key are left out of both the score and the full marks
 */
export function scoreAttempt(attempt) {
  const { config } = attempt;
  const key = attempt.key ?? {};
  const overall = emptyTally();
  const sections = config.sections.map(emptyTally);
  const guesses = { count: 0, right: 0, gained: 0, lost: 0 };
  const sure = { count: 0, right: 0 };
  let bonus = 0;
  let unkeyed = 0;

  for (const q of buildQuestions(config)) {
    const correct = key[q.index];
    const sec = sections[q.sectionIndex];
    if (!correct) {
      unkeyed++;
      continue;
    }
    overall.max += q.marks;
    sec.max += q.marks;

    if (correct === "*") {
      bonus++;
      overall.gained += q.marks;
      sec.gained += q.marks;
      continue;
    }

    const mine = attempt.answers[q.index];
    if (!mine) {
      overall.skipped++;
      sec.skipped++;
      continue;
    }

    const guessed = Boolean(attempt.guesses[q.index]);
    if (guessed) guesses.count++;
    else sure.count++;

    if (mine === correct) {
      overall.right++;
      sec.right++;
      overall.gained += q.marks;
      sec.gained += q.marks;
      if (guessed) {
        guesses.right++;
        guesses.gained += q.marks;
      } else sure.right++;
    } else {
      const penalty = (q.marks * config.negativePercent) / 100;
      overall.wrong++;
      sec.wrong++;
      overall.lost += penalty;
      sec.lost += penalty;
      if (guessed) guesses.lost += penalty;
    }
  }

  const total = overall.gained - overall.lost;
  const percent = overall.max ? (total / overall.max) * 100 : 0;
  return {
    ...overall,
    bonus,
    unkeyed,
    total,
    percent,
    passed: percent + 1e-9 >= config.passPercent,
    sections: sections.map((s) => ({ ...s, total: s.gained - s.lost })),
    guesses,
    sure,
  };
}

/** Accuracy above which guessing gains marks on average (20% negative → ≈0.167). */
export function breakEvenAccuracy(negativePercent) {
  const f = negativePercent / 100;
  return f / (1 + f);
}

// Answer letters, * for bonus, and - or X to clear. Digits, spaces and dots are
// ignored, so "1.a 2.c 3-b" style keys work.
const TOKEN = /[A-E*X-]/g;

/**
 * Applies pasted key text to an existing key, starting at `startIndex`.
 * Returns { key, applied, outOfRange, extra }.
 */
export function parseKeyText(text, existing, { startIndex, total, options }) {
  // "3-b": a hyphen right after a number is a separator, not "clear this question".
  const cleaned = text.toUpperCase().replace(/(\d)\s*-/g, "$1 ");
  const tokens = cleaned.match(TOKEN) ?? [];
  const key = { ...existing };
  let index = startIndex;
  let applied = 0;
  let outOfRange = 0;

  for (const token of tokens) {
    if (index >= total) break;
    if (token === "*") key[index] = "*";
    else if (token === "-" || token === "X") delete key[index];
    else {
      const pos = OPTION_LETTERS.indexOf(token);
      if (pos < options) key[index] = OPTION_LETTERS[pos];
      else {
        outOfRange++; // e.g. an "E" in a 4-option test
        delete key[index];
      }
    }
    index++;
    applied++;
  }

  return { key, applied, outOfRange, extra: tokens.length - applied };
}