// Question sets: our own practice sets and past questions from books, taken as a
// test: answer every question, then see the score with answers and explanations.
// Book sets show a credit; our own don't (see question-sets/index.js).
import { useEffect, useRef, useState } from "react";
import { useApp } from "../AppState.jsx";
import { useConfirm, useToast } from "../components/feedback.jsx";
import { Badge, EmptyState, Icon, PageHeader } from "../components/ui.jsx";
import { OPTION_LETTERS, formatClock, formatDateTime, formatDuration, plural } from "../lib/exam.js";
import * as storage from "../lib/storage.js";
import { BOOK_SETS, OWN_SETS, answerLabel, creditLine, findSet, isCorrect } from "../question-sets/index.js";
import { SYLLABUS } from "../syllabus/nec-computer.js";

const WARN_MS = 10 * 60_000; // the clock turns orange for the last 10 minutes

const range = (n) => Array.from({ length: n }, (_, i) => i);

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Time limit of a run in ms; 0 = untimed. Retries of missed questions are never timed. */
const limitOf = (set, run) => (set.minutes && !run.partial ? set.minutes * 60_000 : 0);
const timeLeft = (set, run) => Math.max(0, limitOf(set, run) - (run.elapsedMs ?? 0));

/** Marks per syllabus chapter: [{ chapter, title, right, total }]. */
function scoreByChapter(set, run) {
  const byChapter = new Map();
  for (const i of run.order) {
    const q = set.questions[i];
    if (!q.topic) continue;
    const no = Number(q.topic.split(".")[0]);
    const row = byChapter.get(no) ?? { chapter: no, title: SYLLABUS.find((c) => c.chapter === no)?.title ?? "", right: 0, total: 0 };
    row.total += 1;
    if (isCorrect(q, run.answers[i])) row.right += 1;
    byChapter.set(no, row);
  }
  return [...byChapter.values()].sort((a, b) => a.chapter - b.chapter);
}

/** Correct count for a run; `order` holds indices into set.questions. */
function scoreRun(set, run) {
  const right = run.order.filter((i) => isCorrect(set.questions[i], run.answers[i])).length;
  const answered = run.order.filter((i) => run.answers[i]).length;
  return { right, wrong: answered - right, blank: run.order.length - answered, total: run.order.length, percent: run.order.length ? (right / run.order.length) * 100 : 0 };
}

export default function SetsScreen() {
  const app = useApp();
  const confirm = useConfirm();
  const [run, setRun] = useState(() => {
    const saved = storage.loadSetRun();
    return saved && findSet(saved.setId) ? saved : null;
  });
  const [view, setView] = useState(() => (run ? (run.finished ? "result" : "quiz") : "list"));
  const [scores, setScores] = useState(storage.loadSetScores);
  // Opens on the list that holds the last set you were taking.
  const [tab, setTab] = useState(() => (run && !findSet(run.setId).own ? "books" : "own"));

  useEffect(() => {
    storage.saveSetRun(run);
  }, [run]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view, run?.setId]);

  const set = run ? findSet(run.setId) : null;

  const begin = async (s, { order, partial = false } = {}) => {
    if (run && !run.finished && run.setId !== s.id) {
      const other = findSet(run.setId);
      const ok = await confirm({
        title: "Leave your other set?",
        body: `You have an unfinished run of “${other?.title ?? "another set"}”. Starting this one discards it.`,
        confirmLabel: "Start this set",
        tone: "danger",
      });
      if (!ok) return;
    }
    // Our own sets come in a new order each time; book sets keep the book's order.
    const all = range(s.questions.length);
    setRun({
      setId: s.id,
      order: order ?? (s.own ? shuffled(all) : all),
      partial,
      answers: {},
      flags: {}, // questions marked for review
      elapsedMs: 0,
      current: 0,
      finished: false,
    });
    setView("quiz");
  };

  const finish = (timeUp = false) => {
    const r = scoreRun(set, run);
    if (!run.partial) {
      const prev = scores[set.id];
      const next = { ...scores, [set.id]: { last: r.percent, best: Math.max(r.percent, prev?.best ?? 0), at: Date.now(), runs: (prev?.runs ?? 0) + 1 } };
      setScores(next);
      storage.saveSetScores(next);
    }
    setRun({ ...run, finished: true, timeUp });
    setView("result");
  };

  if (view === "quiz" && set && run && !run.finished) {
    return <Quiz set={set} run={run} setRun={setRun} onFinish={finish} onExit={() => setView("list")} />;
  }
  if (view === "result" && set && run?.finished) {
    return (
      <Result
        set={set}
        run={run}
        onRetry={() => begin(set, { order: run.partial ? run.order : undefined, partial: run.partial })}
        onRetryWrong={(wrong) => begin(set, { order: wrong, partial: true })}
        onBack={() => setView("list")}
      />
    );
  }

  const card = (s) => (
    <SetCard
      key={s.id}
      set={s}
      score={scores[s.id]}
      run={run && !run.finished && run.setId === s.id ? run : null}
      onStart={() => begin(s)}
      onResume={() => setView("quiz")}
    />
  );
  const full = OWN_SETS.filter((s) => s.group !== "chapter");
  const chapters = OWN_SETS.filter((s) => s.group === "chapter");

  return (
    <div className="mq-stack-lg">
      <PageHeader
        title="Question sets"
        subtitle="Answer every question, then see your score with the correct answers and explanations."
        actions={
          <button type="button" className="mq-btn mq-btn-secondary" onClick={() => app.navigate("syllabus")}>
            <Icon name="file" size={16} /> View syllabus
          </button>
        }
      />

      <div className="mq-segmented mq-qs-tabs" role="group" aria-label="Type of set">
        <button type="button" aria-pressed={tab === "own"} onClick={() => setTab("own")}>
          Practice sets ({OWN_SETS.length})
        </button>
        <button type="button" aria-pressed={tab === "books"} onClick={() => setTab("books")}>
          Past questions ({BOOK_SETS.length})
        </button>
      </div>

      {tab === "own" ? (
        <>
          <SetGroup title="Full syllabus" text="In the NEC exam format: 100 questions from all 10 chapters, 2 hours, 50% to pass.">
            {full.map(card)}
          </SetGroup>
          <SetGroup title="By chapter" text="Study one chapter of the syllabus at a time. More chapters are being added.">
            {chapters.map(card)}
          </SetGroup>
        </>
      ) : (
        <SetGroup title="Past questions from books" text="Past licence-exam questions. Each set credits the book it comes from.">
          {BOOK_SETS.map(card)}
        </SetGroup>
      )}
    </div>
  );
}

function SetGroup({ title, text, children }) {
  if (!children.length) return null;
  return (
    <section>
      <h4 className="mq-section-title">{title}</h4>
      <p className="mq-muted mq-qs-group-text">{text}</p>
      <div className="mq-qs-grid">{children}</div>
    </section>
  );
}

/** One set in the list. `run` is its unfinished run, if there is one. */
function SetCard({ set, score, run, onStart, onResume }) {
  return (
    <article className="mq-card mq-qs-set">
      <div className="mq-qs-set-head">
        {set.subject && <Badge tone="primary">{set.subject}</Badge>}
        {set.sample && <Badge tone="warning">Sample</Badge>}
      </div>
      <h4 className="mq-qs-set-title">{set.title}</h4>
      {set.description && <p className="mq-muted">{set.description}</p>}
      <Credit source={set.source} />
      <div className="mq-qs-set-meta">
        <span>
          <Icon name="file" size={16} /> {plural(set.questions.length, "question")}
        </span>
        {set.minutes && (
          <span>
            <Icon name="clock" size={16} /> {run && limitOf(set, run) ? `${formatClock(timeLeft(set, run))} left` : formatDuration(set.minutes * 60_000)}
          </span>
        )}
        {score && (
          <span title={`Last: ${Math.round(score.last)}% · ${formatDateTime(score.at)}`}>
            <Icon name="trophy" size={16} /> Best {Math.round(score.best)}%
          </span>
        )}
      </div>
      <div className="mq-qs-set-actions">
        {run ? (
          <>
            <button type="button" className="mq-btn mq-btn-primary" onClick={onResume}>
              <Icon name="play" size={16} /> Resume ({Object.keys(run.answers).length}/{run.order.length})
            </button>
            <button type="button" className="mq-btn mq-btn-ghost" onClick={onStart}>
              Start over
            </button>
          </>
        ) : (
          <button type="button" className="mq-btn mq-btn-primary" onClick={onStart}>
            <Icon name="play" size={16} /> Start
          </button>
        )}
      </div>
    </article>
  );
}

function Credit({ source, page }) {
  if (!source) return null;
  return (
    <div className="mq-qs-credit">
      <Icon name="info" size={16} />
      <span>
        <b>Source:</b> {creditLine(source)}
        {page ? ` · ${page}` : source.pages ? ` · ${source.pages}` : ""}
        {source.note && <small>{source.note}</small>}
      </span>
    </div>
  );
}

function OptionList({ q, chosen, reveal, onPick, disabled }) {
  return (
    <div className="mq-qs-opts" role="group" aria-label="Options">
      {q.options.map((text, i) => {
        const letter = OPTION_LETTERS[i];
        let state = "";
        if (reveal) {
          if (isCorrect(q, letter)) state = " right";
          else if (letter === chosen) state = " wrong";
          else state = " dim";
        } else if (letter === chosen) state = " chosen";
        return (
          <button
            key={letter}
            type="button"
            className={`mq-qs-opt${state}`}
            aria-pressed={letter === chosen}
            disabled={disabled}
            onClick={() => onPick?.(letter)}
          >
            <span className="mq-qs-letter">{letter}</span>
            <span className="mq-qs-opt-text">{text}</span>
            {reveal && isCorrect(q, letter) && <Icon name="check" size={18} className="mq-qs-mark" />}
            {reveal && letter === chosen && !isCorrect(q, letter) && <Icon name="x" size={18} className="mq-qs-mark" />}
          </button>
        );
      })}
    </div>
  );
}

function Explanation({ q, chosen }) {
  const ok = isCorrect(q, chosen);
  const label = answerLabel(q);
  return (
    <div className={`mq-qs-explain ${chosen ? (ok ? "ok" : "bad") : "none"}`}>
      <b>{!chosen ? `Not answered. Correct answer: ${label}` : ok ? "Correct!" : `Not quite. Correct answer: ${label}`}</b>
      {q.explanation && <p>{q.explanation}</p>}
      {q.note && (
        <p className="mq-qs-note">
          <b>Note:</b> {q.note}
        </p>
      )}
    </div>
  );
}

/** Counts time on a timed run. It stops while the page is hidden, closed or on another screen. */
function useExamClock(limit, setRun) {
  useEffect(() => {
    if (!limit) return;
    let last = Date.now();
    const add = () => {
      const now = Date.now();
      const ms = Math.min(now - last, 5000); // a longer gap means the device was asleep
      last = now;
      setRun((r) => (r && !r.finished ? { ...r, elapsedMs: Math.min(limit, (r.elapsedMs ?? 0) + ms) } : r));
    };
    const t = setInterval(() => {
      if (!document.hidden) add();
    }, 1000);
    const onVisibility = () => {
      if (document.hidden) add();
      else last = Date.now();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [limit, setRun]);
}

function Quiz({ set, run, setRun, onFinish, onExit }) {
  const confirm = useConfirm();
  const toast = useToast();
  const pos = Math.min(run.current, run.order.length - 1);
  const qi = run.order[pos];
  const q = set.questions[qi];
  const chosen = run.answers[qi];
  const isLast = pos === run.order.length - 1;
  const answeredCount = run.order.filter((i) => run.answers[i]).length;

  const flagged = !!run.flags?.[qi];
  const flagCount = run.order.filter((i) => run.flags?.[i]).length;

  const limit = limitOf(set, run);
  const left = timeLeft(set, run);
  const lowTime = limit > 0 && left <= WARN_MS;
  useExamClock(limit, setRun);

  // Submits once only, even if time runs out while the Finish dialog is open.
  const submitted = useRef(false);
  const submit = (timeUp) => {
    if (submitted.current) return;
    submitted.current = true;
    onFinish(timeUp);
  };
  useEffect(() => {
    if (limit && left === 0) submit(true);
  });
  useEffect(() => {
    if (lowTime) toast("10 minutes or less left");
  }, [lowTime, toast]);

  const go = (p) => setRun((r) => ({ ...r, current: Math.max(0, Math.min(r.order.length - 1, p)) }));
  const pick = (letter) => {
    setRun((r) => {
      const cur = r.answers[qi];
      const answers = { ...r.answers };
      if (cur === letter) delete answers[qi];
      else answers[qi] = letter;
      return { ...r, answers };
    });
  };

  const toggleFlag = () => {
    setRun((r) => {
      const flags = { ...r.flags };
      if (flags[qi]) delete flags[qi];
      else flags[qi] = true;
      return { ...r, flags };
    });
  };

  const tryFinish = async () => {
    const blank = run.order.length - answeredCount;
    if (blank || flagCount || limit) {
      const notes = [
        blank && `${plural(blank, "question")} still unanswered. They’ll count as wrong.`,
        flagCount && `${plural(flagCount, "question")} marked for review.`,
        limit && `${formatClock(left)} left on the clock.`,
      ].filter(Boolean);
      const ok = await confirm({
        title: "Finish this set?",
        body: notes.join(" "),
        confirmLabel: "Finish",
        cancelLabel: "Keep going",
      });
      if (!ok) return;
    }
    submit(false);
  };

  // Keyboard: A–E to answer, M to mark for review, ← → to move.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("input, textarea, select, dialog")) return;
      const at = OPTION_LETTERS.indexOf(e.key.toUpperCase());
      if (at >= 0 && at < q.options.length) {
        e.preventDefault();
        pick(OPTION_LETTERS[at]);
      } else if (e.key.toLowerCase() === "m") toggleFlag();
      else if (e.key === "ArrowRight") go(pos + 1);
      else if (e.key === "ArrowLeft") go(pos - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mq-stack-md">
      <div className={`mq-qs-bar${limit ? " timed" : ""}`}>
        <button type="button" className="mq-btn mq-btn-ghost mq-btn-sm" onClick={onExit} title="Your progress is kept">
          <Icon name="exit" size={16} /> All sets
        </button>
        <div className="mq-qs-bar-title">
          <b>{set.title}</b>
          <span className="mq-muted">
            {run.partial ? "Wrong answers only · " : ""}
            {answeredCount}/{run.order.length} answered
          </span>
        </div>
        {limit > 0 && (
          <div className={`mq-timer mq-qs-timer${left <= 60_000 ? " over" : lowTime ? " low" : ""}`} role="timer" title="Time left">
            <Icon name="clock" size={18} />
            <span className="mq-timer-text">{formatClock(left)}</span>
          </div>
        )}
      </div>

      <div className="mq-progress" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={run.order.length} aria-valuenow={answeredCount}>
        <i style={{ width: `${(answeredCount / run.order.length) * 100}%` }} />
      </div>

      <article className="mq-card mq-qs-question" key={qi}>
        <div className="mq-qs-qhead">
          <span className="mq-pill">
            Question {pos + 1} of {run.order.length}
          </span>
          {q.page && <span className="mq-muted mq-qs-page">Book {q.page}</span>}
          {q.topic && <span className="mq-muted mq-qs-page">Topic {q.topic}</span>}
        </div>
        <p className="mq-qs-qtext">{q.question}</p>
        {q.image && <img className="mq-qs-img" src={q.image} alt={`Figure for question ${pos + 1}`} loading="lazy" />}
        <OptionList q={q} chosen={chosen} onPick={pick} />
        <button type="button" className={`mq-btn mq-btn-ghost mq-btn-sm mq-qs-flag${flagged ? " on" : ""}`} aria-pressed={flagged} onClick={toggleFlag}>
          <Icon name="flag" size={16} /> {flagged ? "Marked for review" : "Mark for review"}
        </button>
      </article>

      <div className="mq-qs-nav">
        <button type="button" className="mq-btn mq-btn-secondary" onClick={() => go(pos - 1)} disabled={pos === 0}>
          Previous
        </button>
        {isLast ? (
          <button type="button" className="mq-btn mq-btn-primary" onClick={tryFinish}>
            Finish and see results
          </button>
        ) : (
          <button type="button" className="mq-btn mq-btn-primary" onClick={() => go(pos + 1)}>
            Next <Icon name="arrowRight" size={16} />
          </button>
        )}
      </div>

      <div className="mq-card">
        <div className="mq-qs-palette" aria-label="Jump to a question">
          {run.order.map((i, p) => {
            const a = run.answers[i];
            let cls = "mq-cell";
            if (a) cls += " answered";
            if (run.flags?.[i]) cls += " guessed";
            if (p === pos) cls += " current";
            return (
              <button key={i} type="button" className={cls} onClick={() => go(p)} aria-label={`Question ${p + 1}${a ? ", answered" : ""}${run.flags?.[i] ? ", marked for review" : ""}`}>
                {p + 1}
              </button>
            );
          })}
        </div>
        {flagCount > 0 && <p className="mq-muted mq-qs-legend">Orange dot = marked for review ({flagCount})</p>}
        {!isLast && (
          <button type="button" className="mq-btn mq-btn-ghost mq-btn-sm mq-qs-finish-early" onClick={tryFinish}>
            Finish now
          </button>
        )}
      </div>

      <Credit source={set.source} />
      <p className="mq-muted mq-qs-hint">Tip: press A–{OPTION_LETTERS[q.options.length - 1]} to answer, M to mark for review and ← → to move.</p>
    </div>
  );
}

function Result({ set, run, onRetry, onRetryWrong, onBack }) {
  const r = scoreRun(set, run);
  const wrong = run.order.filter((i) => !isCorrect(set.questions[i], run.answers[i]));
  const [filter, setFilter] = useState("all");
  const shown = filter === "wrong" ? wrong : run.order;
  const chapters = run.partial ? [] : scoreByChapter(set, run);
  const passMark = set.passPercent && !run.partial ? set.passPercent : 0;
  const passed = r.percent >= (passMark || 50);
  const limit = limitOf(set, run);

  return (
    <div className="mq-stack-lg">
      <PageHeader
        title={set.title}
        subtitle={run.partial ? "Results for your wrong-answers retry" : "Your results"}
        actions={
          <button type="button" className="mq-btn mq-btn-secondary" onClick={onBack}>
            <Icon name="exit" size={16} /> All sets
          </button>
        }
      />

      <div className="mq-card mq-qs-score">
        <div className={`mq-qs-score-big ${passed ? "pass" : "fail"}`}>{Math.round(r.percent)}%</div>
        <div className="mq-qs-score-text">
          {passMark > 0 && (
            <div>
              <Badge tone={passed ? "success" : "danger"}>{passed ? "Pass" : "Not passed"}</Badge> <span className="mq-muted">Pass mark: {passMark}%</span>
            </div>
          )}
          <b>
            {r.right} of {r.total} correct
          </b>
          <span className="mq-muted">
            {r.wrong} wrong · {r.blank} unanswered
          </span>
          {limit > 0 && (
            <span className="mq-muted">
              Time taken: {formatClock(run.elapsedMs ?? 0)} of {formatClock(limit)}
              {run.timeUp && ". Time ran out, so the set was submitted."}
            </span>
          )}
          <div className="mq-qs-set-actions">
            <button type="button" className="mq-btn mq-btn-primary" onClick={onRetry}>
              <Icon name="refresh" size={16} /> Try again
            </button>
            {wrong.length > 0 && (
              <button type="button" className="mq-btn mq-btn-secondary" onClick={() => onRetryWrong(wrong)}>
                Retry {wrong.length === 1 ? "the one" : `the ${wrong.length}`} I missed
              </button>
            )}
          </div>
        </div>
      </div>

      <Credit source={set.source} />

      {chapters.length > 1 && (
        <div className="mq-card">
          <h4 className="mq-card-title">Score by chapter</h4>
          <div className="mq-section-bars">
            {chapters.map((c) => (
              <div key={c.chapter} className="mq-section-bar">
                <div className="mq-section-bar-head">
                  <b>
                    {c.chapter}. {c.title}
                  </b>
                  <span>
                    {c.right}/{c.total}
                  </span>
                </div>
                <div className="mq-progress">
                  <i style={{ width: `${(c.right / c.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="mq-section-row">
          <h4 className="mq-section-title">Answers and explanations</h4>
          <div className="mq-segmented mq-qs-filter" role="group" aria-label="Show">
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              All ({run.order.length})
            </button>
            <button type="button" aria-pressed={filter === "wrong"} onClick={() => setFilter("wrong")}>
              Missed ({wrong.length})
            </button>
          </div>
        </div>
        {shown.length === 0 ? (
          <EmptyState icon="trophy" title="Nothing missed">
            Every question was right.
          </EmptyState>
        ) : (
          <div className="mq-stack-md">
            {shown.map((i) => {
              const q = set.questions[i];
              const p = run.order.indexOf(i);
              return (
                <article key={i} className="mq-card mq-qs-question">
                  <div className="mq-qs-qhead">
                    <span className="mq-pill">Question {p + 1}</span>
                    {q.page && <span className="mq-muted mq-qs-page">Book {q.page}</span>}
                    {q.topic && <span className="mq-muted mq-qs-page">Topic {q.topic}</span>}
                  </div>
                  <p className="mq-qs-qtext">{q.question}</p>
                  {q.image && <img className="mq-qs-img" src={q.image} alt={`Figure for question ${p + 1}`} loading="lazy" />}
                  <OptionList q={q} chosen={run.answers[i]} reveal disabled />
                  <Explanation q={q} chosen={run.answers[i]} />
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}