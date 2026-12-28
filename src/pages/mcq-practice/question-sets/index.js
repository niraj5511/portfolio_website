// Question sets: ready-made MCQs with answers and explanations. Two kinds:
//   - Our own practice sets, in own/ (own: true). They have no credit line.
//   - Past questions from books, in this folder. Each credits its book in `source`.
//
// Our own sets use the same format as below, but with these instead of `source`:
//   own: true,
//   group: "chapter" or "full",      // which list it appears in
//   chapter: 1,                      // for chapter sets, the syllabus chapter number
//   minutes: 120,                    // optional time limit; leave out for an untimed set
//   passPercent: 50,                 // optional pass mark, shown in the result
// Our own sets are shuffled on every attempt.
// and each question can have `topic: "1.2"`, its syllabus topic (see ../syllabus).
//
// To add a book set:
//   1. Copy an existing set file to a new file in this folder (e.g. nec-civil-ch1.js).
//   2. Fill in `source` (the book credit) and `questions`.
//   3. Import it below and add it to SETS.
//
// Set format:
// {
//   id: "unique-id",                 // letters, digits and dashes; never change it once published
//   title: "Structural Analysis – Set 1",
//   subject: "Civil Engineering",    // optional, shown as a badge
//   description: "...",              // optional, one line
//   source: {                        // the book credit, shown on the set and in results
//     book: "Book title",
//     authors: "Author name(s)",
//     publisher: "Publisher",        // optional
//     edition: "2nd edition, 2024",  // optional
//     pages: "pp. 45–52",            // optional
//     note: "...",                   // optional, e.g. "Used with the author's permission"
//   },
//   questions: [
//     {
//       question: "Question text. Line breaks are kept.",
//       options: ["first", "second", "third", "fourth"],   // 2 to 5 options → A, B, C, D, E
//       answer: "B",                                       // letter of the correct option, or ["A", "B"] if the book accepts more than one
//       explanation: "Why B is right.",                    // optional
//       note: "...",                                       // optional, e.g. where the book's key looks off
//       page: "p. 46",                                     // optional, page in the book
//       image: "/mcq-images/fig-1.png",                    // optional, a figure in public/mcq-images
//     },
//   ],
// }
import { OPTION_LETTERS } from "../lib/exam.js";
import computerFullSet1 from "./own/computer-full-set-1.js";
import computerFullSet2 from "./own/computer-full-set-2.js";
import panaComputerSet1 from "./pana-computer-set-1.js";
import panaComputerSet2 from "./pana-computer-set-2.js";
import panaComputerSet3 from "./pana-computer-set-3.js";
import panaComputerSet4 from "./pana-computer-set-4.js";
import panaComputerSet5 from "./pana-computer-set-5.js";
import panaComputerSet6 from "./pana-computer-set-6.js";
import panaComputerSet7 from "./pana-computer-set-7.js";
import panaComputerSet8 from "./pana-computer-set-8.js";

const SETS = [
  // our own: full syllabus
  computerFullSet1,
  computerFullSet2,
  // past questions from books
  panaComputerSet1,
  panaComputerSet2,
  panaComputerSet3,
  panaComputerSet4,
  panaComputerSet5,
  panaComputerSet6,
  panaComputerSet7,
  panaComputerSet8,
];

/** Correct letters of a question as a list (the book may accept more than one). */
export const answersOf = (q) => (Array.isArray(q.answer) ? q.answer : [q.answer]);
export const isCorrect = (q, letter) => answersOf(q).includes(letter);
/** "B" or "A or B" */
export const answerLabel = (q) => answersOf(q).join(" or ");

/** Returns a list of problems in a set, so mistakes show up in the console while developing. */
export function checkSet(set) {
  const problems = [];
  if (!set.id) problems.push("missing id");
  if (!set.title) problems.push("missing title");
  if (!set.own && !set.source?.book) problems.push("missing source.book (the book credit)");
  if (!Array.isArray(set.questions) || !set.questions.length) problems.push("no questions");
  (set.questions ?? []).forEach((q, i) => {
    const n = `question ${i + 1}`;
    if (!q.question?.trim()) problems.push(`${n}: no text`);
    if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5) problems.push(`${n}: needs 2 to 5 options`);
    for (const letter of Array.isArray(q.answer) ? q.answer : [q.answer]) {
      const at = OPTION_LETTERS.indexOf(letter);
      if (at < 0 || at >= (q.options?.length ?? 0)) problems.push(`${n}: answer "${letter}" is not one of its options`);
    }
  });
  return problems;
}

const ids = new Set();
for (const set of SETS) {
  const problems = checkSet(set);
  if (ids.has(set.id)) problems.push("duplicate id");
  ids.add(set.id);
  if (problems.length) console.warn(`MCQ question set "${set.id || set.title}":`, problems.join("; "));
}

export const QUESTION_SETS = SETS.filter((s) => checkSet(s).length === 0);
export const OWN_SETS = QUESTION_SETS.filter((s) => s.own);
export const BOOK_SETS = QUESTION_SETS.filter((s) => !s.own);
export const findSet = (id) => QUESTION_SETS.find((s) => s.id === id) ?? null;

/** "Book — Authors (Publisher, Edition)" */
export function creditLine(source) {
  const extra = [source.publisher, source.edition].filter(Boolean).join(", ");
  return `${source.book}${source.authors ? ` — ${source.authors}` : ""}${extra ? ` (${extra})` : ""}`;
}