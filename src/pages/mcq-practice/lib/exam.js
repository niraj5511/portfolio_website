// Exam formats, question numbering, validation and display formatting.
// Pure functions only: no React, no browser storage.

export const OPTION_LETTERS = ["A", "B", "C", "D", "E"];
export const MAX_QUESTIONS = 1000;
export const CUSTOM_PRESET_ID = "custom";

/*
  An exam config looks like:
  {
    name: "Model set 3",
    sections: [{ name: "Short questions", count: 60, marks: 1 }, ...],
    options: 4,              // 4 (A–D) or 5 (A–E)
    negativePercent: 0,      // % of a question's marks lost for a wrong answer
    minutes: 120,            // 0 = untimed
    passPercent: 50,
    startNumber: 1,          // printed number of the first question
  }
  Answers and keys are stored by question INDEX (0-based), not printed number.
*/
export const PRESETS = [
  {
    id: "nec",
    icon: "trophy",
    label: "NEC licence exam (current)",
    note: "100 × 1 mark · 2 hr · pass 50%",
    config: { sections: [{ name: "", count: 100, marks: 1 }], options: 4, negativePercent: 0, minutes: 120, passPercent: 50 },
  },
  {
    id: "nec-old",
    icon: "layers",
    label: "NEC licence exam (old format)",
    note: "60 × 1 + 20 × 2 marks · 2 hr",
    config: {
      sections: [
        { name: "Short questions", count: 60, marks: 1 },
        { name: "Long questions", count: 20, marks: 2 },
      ],
      options: 4,
      negativePercent: 0,
      minutes: 120,
      passPercent: 50,
    },
  },
  {
    id: "loksewa",
    icon: "file",
    label: "Lok Sewa objective paper",
    note: "50 × 2 marks · 20% negative · 45 min",
    config: { sections: [{ name: "", count: 50, marks: 2 }], options: 4, negativePercent: 20, minutes: 45, passPercent: 40 },
  },
  {
    id: "half",
    icon: "clock",
    label: "Half mock",
    note: "50 × 1 mark · 1 hr",
    config: { sections: [{ name: "", count: 50, marks: 1 }], options: 4, negativePercent: 0, minutes: 60, passPercent: 50 },
  },
  {
    id: "drill",
    icon: "target",
    label: "Chapter drill",
    note: "20 × 1 mark · 25 min",
    config: { sections: [{ name: "", count: 20, marks: 1 }], options: 4, negativePercent: 0, minutes: 25, passPercent: 50 },
  },
  {
    id: "free",
    icon: "bolt",
    label: "Untimed practice",
    note: "30 × 1 mark · no clock",
    config: { sections: [{ name: "", count: 30, marks: 1 }], options: 4, negativePercent: 0, minutes: 0, passPercent: 50 },
  },
];

export function configFromPreset(preset, name = "") {
  return { ...structuredClone(preset.config), name, startNumber: 1 };
}

/** Flattens sections into one numbered list: [{ index, number, marks, sectionIndex }]. */
export function buildQuestions(config) {
  const out = [];
  let number = config.startNumber;
  config.sections.forEach((section, sectionIndex) => {
    for (let k = 0; k < section.count; k++) {
      out.push({ index: out.length, number: number++, marks: section.marks, sectionIndex });
    }
  });
  return out;
}

export const totalQuestions = (config) => config.sections.reduce((t, s) => t + s.count, 0);
export const fullMarks = (config) => config.sections.reduce((t, s) => t + s.count * s.marks, 0);
export const optionLetters = (config) => OPTION_LETTERS.slice(0, config.options);
export const sectionLabel = (section, index) => section.name.trim() || `Section ${String.fromCharCode(65 + index)}`;
export const hasKey = (attempt) => !!attempt.key && Object.keys(attempt.key).length > 0;
export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Returns an error message, or null when the config can be started. */
export function validateConfig(config) {
  if (!config.sections.length) return "Add at least one section.";
  for (const s of config.sections) {
    if (!Number.isInteger(s.count) || s.count < 1) return "Each section needs a whole number of questions (at least 1).";
    if (!(s.marks > 0)) return "Each section needs marks greater than 0.";
  }
  if (totalQuestions(config) > MAX_QUESTIONS) return `Keep it to ${MAX_QUESTIONS} questions or fewer.`;
  if (config.minutes < 0) return "Time limit can’t be negative.";
  if (config.passPercent < 0 || config.passPercent > 100) return "Pass mark must be between 0 and 100%.";
  if (!Number.isInteger(config.startNumber) || config.startNumber < 1) return "First question number must be 1 or more.";
  return null;
}

/** Time used on a sheet. `runningSince` is null while paused. */
export function sheetElapsed(sheet, now) {
  return sheet.elapsedMs + (sheet.runningSince ? Math.max(0, now - sheet.runningSince) : 0);
}

export function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/* ---------- formatting ---------- */

/** Rounds to 2 decimals and drops trailing zeros: 67.5, 68, 0.33 */
export const formatNumber = (n) => String(Math.round(n * 100) / 100);

/** 1:05:09 or 4:09 */
export function formatClock(ms) {
  const s = Math.floor(Math.abs(ms) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  const sec = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

/** 2 hr, 1 hr 30 min, 45 min */
export function formatDuration(ms) {
  const m = Math.round(ms / 60000);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}`;
}

export function formatDateTime(ts) {
  const d = new Date(ts);
  return `${d.toLocaleDateString(undefined, { day: "numeric", month: "short" })}, ${d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
}

export const formatNegative = (percent) => (Math.abs(percent - 33.33) < 0.01 ? "⅓" : `${percent}%`);
export const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;