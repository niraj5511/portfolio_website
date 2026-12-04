// The answer-sheet building blocks, shared by the test, the key and the review.
import { memo } from "react";
import { chunk, formatNumber, sectionLabel } from "../lib/exam.js";
import { Icon } from "./ui.jsx";

/** Questions in cards of 10, like the blocks on a printed OMR sheet. */
export function Blocks({ questions, renderRow }) {
  return (
    <div className="mq-omr">
      {chunk(questions, 10).map((block) => (
        <div className="mq-block" key={block[0].index}>
          <div className="mq-block-head">
            Q{block[0].number}–{block[block.length - 1].number}
          </div>
          {block.map((q) => renderRow(q))}
        </div>
      ))}
    </div>
  );
}

/** Blocks grouped under a heading per section. */
export function SectionedGrid({ config, questions, renderRow }) {
  const showHeadings = config.sections.length > 1 || config.sections.some((s) => s.name.trim());
  return (
    <>
      {config.sections.map((s, si) => {
        const qs = questions.filter((q) => q.sectionIndex === si);
        if (!qs.length) return null;
        return (
          <div key={si} className="mq-omr-section">
            {showHeadings && (
              <div className="mq-section-head">
                <h4>{sectionLabel(s, si)}</h4>
                <span className="mq-pill">
                  {s.count} × {formatNumber(s.marks)} mark{s.marks === 1 ? "" : "s"}
                </span>
              </div>
            )}
            <Blocks questions={qs} renderRow={renderRow} />
          </div>
        );
      })}
    </>
  );
}

/**
 * One fillable row. variant 'answer' shows a "?" guess toggle;
 * variant 'key' shows a "★" bonus toggle.
 */
export const OmrRow = memo(function OmrRow({ question: q, letters, selected, variant, flagged, isCurrent, onPick, onFlag, onFocusRow }) {
  const flagLabel = variant === "key" ? "bonus question (marks to everyone)" : "mark as a guess";
  return (
    <div id={`mq-q-${q.index}`} className={`mq-row${isCurrent ? " current" : ""}${selected ? " filled" : ""}`} onClick={() => onFocusRow(q.index)}>
      <span className="mq-qnum">{q.number}</span>
      <div className="mq-bubbles" role="group" aria-label={`Question ${q.number}`}>
        {letters.map((l) => {
          const on = selected === l;
          return (
            <button
              key={l}
              type="button"
              className={`mq-bubble${on ? " on" : ""}`}
              aria-pressed={on}
              aria-label={`Question ${q.number}, option ${l}`}
              onClick={() => onPick(q.index, l)}
            >
              {l}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={`mq-flag${flagged ? " on" : ""}`}
        aria-pressed={flagged}
        title={flagLabel}
        aria-label={`Question ${q.number}: ${flagLabel}`}
        onClick={() => onFlag(q.index)}
      >
        {variant === "key" ? "★" : "?"}
      </button>
    </div>
  );
});

const STATUS_TEXT = { right: "Correct", wrong: "Wrong", skipped: "Blank", unkeyed: "No key" };

/** Read-only checked row: your bubble green/red, the correct one ringed. */
export function ReviewRow({ question: q, letters, mine, correct, status, guessed }) {
  const label = correct === "*" ? "Bonus question" : STATUS_TEXT[status];
  return (
    <div className={`mq-row review s-${status}`}>
      <span className="mq-qnum">{q.number}</span>
      <div className="mq-bubbles">
        {letters.map((l) => {
          let cls = "mq-bubble";
          if (correct === l) cls += " correct";
          if (mine === l) cls += ` mine ${status}`;
          return (
            <span key={l} className={cls}>
              {l}
            </span>
          );
        })}
      </div>
      {guessed && (
        <span className="mq-guess-tag" title="You marked this as a guess">
          guess
        </span>
      )}
      <span className="mq-status" title={label} aria-label={label}>
        {correct === "*" ? "★" : <Icon name={status === "right" ? "check" : status === "wrong" ? "x" : "minus"} size={18} />}
      </span>
    </div>
  );
}

/** Exam-style overview: every question number, coloured by state; tap to jump. */
export function QuestionPalette({ questions, answers, guesses, current, onJump }) {
  const answered = Object.keys(answers).length;
  const guessed = Object.keys(guesses).length;
  return (
    <div className="mq-palette">
      <div className="mq-palette-grid">
        {questions.map((q) => {
          const isAnswered = !!answers[q.index];
          const cls = `mq-cell${isAnswered ? " answered" : ""}${guesses[q.index] ? " guessed" : ""}${q.index === current ? " current" : ""}`;
          return (
            <button
              key={q.index}
              type="button"
              className={cls}
              onClick={() => onJump(q.index)}
              aria-label={`Question ${q.number}${isAnswered ? ", answered" : ", blank"}${guesses[q.index] ? ", guess" : ""}`}
            >
              {q.number}
            </button>
          );
        })}
      </div>
      <ul className="mq-legend">
        <li><i className="mq-lg answered" /> Answered <b>{answered}</b></li>
        <li><i className="mq-lg guessed" /> Guess <b>{guessed}</b></li>
        <li><i className="mq-lg" /> Blank <b>{questions.length - answered}</b></li>
      </ul>
    </div>
  );
}