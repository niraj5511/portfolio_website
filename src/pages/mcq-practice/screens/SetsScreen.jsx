// Question sets: ready-made MCQs from books, with instant answers and
// explanations. Each set is credited to its book (see question-sets/index.js).
import { useEffect, useMemo, useState } from "react";
import { useConfirm } from "../components/feedback.jsx";
import { Badge, EmptyState, Icon, PageHeader } from "../components/ui.jsx";
import { OPTION_LETTERS, formatDateTime, plural } from "../lib/exam.js";
import * as storage from "../lib/storage.js";
import { QUESTION_SETS, answerLabel, creditLine, findSet, isCorrect } from "../question-sets/index.js";

const range = (n) => Array.from({ length: n }, (_, i) => i);
function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Correct count for a run; `order` holds indices into set.questions. */
function scoreRun(set, run) {
  const right = run.order.filter((i) => isCorrect(set.questions[i], run.answers[i])).length;
  const answered = run.order.filter((i) => run.answers[i]).length;
  return { right, wrong: answered - right, blank: run.order.length - answered, total: run.order.length, percent: run.order.length ? (right / run.order.length) * 100 : 0 };
}

export default function SetsScreen() {
  const confirm = useConfirm();
  const [run, setRun] = useState(() => {
    const saved = storage.loadSetRun();
    return saved && findSet(saved.setId) ? saved : null;
  });
  const [view, setView] = useState(() => (run ? (run.finished ? "result" : "quiz") : "list"));
  const [scores, setScores] = useState(storage.loadSetScores);
  const [mode, setMode] = useState(() => run?.mode ?? "test");
  const [shuffle, setShuffle] = useState(false);

  useEffect(() => {
    storage.saveSetRun(run);
  }, [run]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [view, run?.setId]);

  const set = run ? findSet(run.setId) : null;

  const begin = async (s, { order, partial = false, runMode = mode } = {}) => {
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
    const all = range(s.questions.length);
    setRun({
      setId: s.id,
      mode: runMode,
      order: order ?? (shuffle ? shuffled(all) : all),
      partial,
      answers: {},
      current: 0,
      finished: false,
    });
    setView("quiz");
  };

  const finish = () => {
    const r = scoreRun(set, run);
    if (!run.partial) {
      const prev = scores[set.id];
      const next = { ...scores, [set.id]: { last: r.percent, best: Math.max(r.percent, prev?.best ?? 0), at: Date.now(), runs: (prev?.runs ?? 0) + 1 } };
      setScores(next);
      storage.saveSetScores(next);
    }
    setRun({ ...run, finished: true });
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
        onRetry={() => begin(set, { runMode: run.mode, order: run.partial ? shuffled(run.order) : undefined, partial: run.partial })}
        onRetryWrong={(wrong) => begin(set, { order: wrong, partial: true, runMode: run.mode })}
        onBack={() => setView("list")}
      />
    );
  }

  return (
    <div className="mq-stack-lg">
      <PageHeader title="Question sets" subtitle="Ready-made questions from licence-exam books, with answers and explanations. Each set credits the book it comes from." />

      <div className="mq-card mq-qs-options">
        <div>
          <span className="mq-qs-label">Mode</span>
          <div className="mq-segmented" role="group" aria-label="Mode">
            <button type="button" aria-pressed={mode === "test"} onClick={() => setMode("test")}>
              Test
            </button>
            <button type="button" aria-pressed={mode === "practice"} onClick={() => setMode("practice")}>
              Practice
            </button>
          </div>
          <p className="mq-muted mq-qs-mode-note">
            {mode === "practice" ? "See the answer and explanation right after each question." : "Answer everything first, then see your score and all explanations."}
          </p>
        </div>
        <label className="mq-qs-check">
          <input type="checkbox" checked={shuffle} onChange={(e) => setShuffle(e.target.checked)} />
          Shuffle question order
        </label>
      </div>

      {QUESTION_SETS.length === 0 ? (
        <EmptyState icon="file" title="No question sets yet">
          Sets added to the question-sets folder appear here.
        </EmptyState>
      ) : (
        <div className="mq-qs-grid">
          {QUESTION_SETS.map((s) => {
            const sc = scores[s.id];
            const inProgress = run && !run.finished && run.setId === s.id;
            const done = inProgress ? Object.keys(run.answers).length : 0;
            return (
              <article key={s.id} className="mq-card mq-qs-set">
                <div className="mq-qs-set-head">
                  {s.subject && <Badge tone="primary">{s.subject}</Badge>}
                  {s.sample && <Badge tone="warning">Sample</Badge>}
                </div>
                <h4 className="mq-qs-set-title">{s.title}</h4>
                {s.description && <p className="mq-muted">{s.description}</p>}
                <Credit source={s.source} />
                <div className="mq-qs-set-meta">
                  <span>
                    <Icon name="file" size={16} /> {plural(s.questions.length, "question")}
                  </span>
                  {sc && (
                    <span title={`Last: ${Math.round(sc.last)}% · ${formatDateTime(sc.at)}`}>
                      <Icon name="trophy" size={16} /> Best {Math.round(sc.best)}%
                    </span>
                  )}
                </div>
                <div className="mq-qs-set-actions">
                  {inProgress ? (
                    <>
                      <button type="button" className="mq-btn mq-btn-primary" onClick={() => setView("quiz")}>
                        <Icon name="play" size={16} /> Resume ({done}/{run.order.length})
                      </button>
                      <button type="button" className="mq-btn mq-btn-ghost" onClick={() => begin(s)}>
                        Start over
                      </button>
                    </>
                  ) : (
                    <button type="button" className="mq-btn mq-btn-primary" onClick={() => begin(s)}>
                      <Icon name="play" size={16} /> Start
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Credit({ source, page }) {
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

function Quiz({ set, run, setRun, onFinish, onExit }) {
  const confirm = useConfirm();
  const pos = Math.min(run.current, run.order.length - 1);
  const qi = run.order[pos];
  const q = set.questions[qi];
  const chosen = run.answers[qi];
  const practice = run.mode === "practice";
  const reveal = practice && !!chosen;
  const isLast = pos === run.order.length - 1;
  const answeredCount = run.order.filter((i) => run.answers[i]).length;
  const live = useMemo(() => (practice ? scoreRun(set, run) : null), [practice, set, run]);

  const go = (p) => setRun((r) => ({ ...r, current: Math.max(0, Math.min(r.order.length - 1, p)) }));
  const pick = (letter) => {
    setRun((r) => {
      const cur = r.answers[qi];
      if (r.mode === "practice" && cur) return r; // locked once checked
      const answers = { ...r.answers };
      if (cur === letter) delete answers[qi];
      else answers[qi] = letter;
      return { ...r, answers };
    });
  };

  const tryFinish = async () => {
    const blank = run.order.length - answeredCount;
    if (blank) {
      const ok = await confirm({
        title: "Finish this set?",
        body: `${plural(blank, "question")} still unanswered. They’ll count as wrong.`,
        confirmLabel: "Finish",
        cancelLabel: "Keep going",
      });
      if (!ok) return;
    }
    onFinish();
  };

  // Keyboard: A–E to answer, ← → to move.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("input, textarea, select, [role=dialog]")) return;
      const at = OPTION_LETTERS.indexOf(e.key.toUpperCase());
      if (at >= 0 && at < q.options.length) {
        e.preventDefault();
        pick(OPTION_LETTERS[at]);
      } else if (e.key === "ArrowRight") go(pos + 1);
      else if (e.key === "ArrowLeft") go(pos - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="mq-stack-md">
      <div className="mq-qs-bar">
        <button type="button" className="mq-btn mq-btn-ghost mq-btn-sm" onClick={onExit} title="Your progress is kept">
          <Icon name="exit" size={16} /> All sets
        </button>
        <div className="mq-qs-bar-title">
          <b>{set.title}</b>
          <span className="mq-muted">
            {practice ? "Practice mode" : "Test mode"}
            {run.partial ? " · wrong answers only" : ""}
            {live ? ` · ${live.right} right, ${live.wrong} wrong` : ` · ${answeredCount}/${run.order.length} answered`}
          </span>
        </div>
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
        </div>
        <p className="mq-qs-qtext">{q.question}</p>
        {q.image && <img className="mq-qs-img" src={q.image} alt={`Figure for question ${pos + 1}`} loading="lazy" />}
        <OptionList q={q} chosen={chosen} reveal={reveal} onPick={pick} disabled={reveal} />
        {reveal && <Explanation q={q} chosen={chosen} />}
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
            if (a) cls += practice ? (isCorrect(set.questions[i], a) ? " right" : " wrong") : " answered";
            if (p === pos) cls += " current";
            return (
              <button key={i} type="button" className={cls} onClick={() => go(p)} aria-label={`Question ${p + 1}${a ? ", answered" : ""}`}>
                {p + 1}
              </button>
            );
          })}
        </div>
        {!isLast && (
          <button type="button" className="mq-btn mq-btn-ghost mq-btn-sm mq-qs-finish-early" onClick={tryFinish}>
            Finish now
          </button>
        )}
      </div>

      <Credit source={set.source} />
      <p className="mq-muted mq-qs-hint">Tip: press A–{OPTION_LETTERS[q.options.length - 1]} to answer and ← → to move.</p>
    </div>
  );
}

function Result({ set, run, onRetry, onRetryWrong, onBack }) {
  const r = scoreRun(set, run);
  const wrong = run.order.filter((i) => !isCorrect(set.questions[i], run.answers[i]));
  const [filter, setFilter] = useState("all");
  const shown = filter === "wrong" ? wrong : run.order;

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
        <div className={`mq-qs-score-big ${r.percent >= 50 ? "pass" : "fail"}`}>{Math.round(r.percent)}%</div>
        <div className="mq-qs-score-text">
          <b>
            {r.right} of {r.total} correct
          </b>
          <span className="mq-muted">
            {r.wrong} wrong · {r.blank} unanswered
          </span>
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