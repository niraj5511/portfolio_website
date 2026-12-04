import { useMemo, useState } from "react";
import { useApp } from "../AppState.jsx";
import { useConfirm, useToast } from "../components/feedback.jsx";
import { Confetti, ScoreRing } from "../components/graphics.jsx";
import { Blocks, ReviewRow } from "../components/sheet.jsx";
import { Icon, StatCard, Stepper } from "../components/ui.jsx";
import { useCountUp } from "../hooks.js";
import { buildQuestions, formatClock, formatDateTime, formatDuration, formatNegative, formatNumber, optionLetters, plural, sectionLabel } from "../lib/exam.js";
import { breakEvenAccuracy, questionStatus, scoreAttempt } from "../lib/scoring.js";

const FILTERS = [
  ["all", "All"],
  ["wrong", "Wrong"],
  ["skipped", "Blank"],
  ["guess", "Guesses"],
  ["right", "Correct"],
];
const EMPTY = {
  all: "Nothing to show.",
  wrong: "No wrong answers. Excellent work.",
  skipped: "You answered every question.",
  guess: "No answers were marked as guesses.",
  right: "No correct answers yet.",
};

export default function ResultScreen({ attempt }) {
  const app = useApp();
  const confirm = useConfirm();
  const toast = useToast();
  const { config } = attempt;
  const r = useMemo(() => scoreAttempt(attempt), [attempt]);
  const questions = useMemo(() => buildQuestions(config), [config]);
  const letters = optionLetters(config);
  const [filter, setFilter] = useState("all");
  const animatedTotal = useCountUp(r.total);
  const animatedPct = useCountUp(r.percent);

  const statusOf = (i) => questionStatus(attempt, i);
  const counts = {
    all: questions.length,
    wrong: r.wrong,
    skipped: r.skipped,
    guess: Object.keys(attempt.guesses).length,
    right: r.right + r.bonus,
  };
  const shown = questions.filter((q) => (filter === "all" ? true : filter === "guess" ? !!attempt.guesses[q.index] : statusOf(q.index) === filter));

  const keyed = Math.max(1, questions.length - r.unkeyed);
  const attempted = r.right + r.wrong;
  const limitMs = config.minutes * 60_000;

  const copyRevisionList = async () => {
    const nums = (s) => questions.filter((q) => statusOf(q.index) === s).map((q) => q.number).join(", ") || "none";
    const text = `${config.name || "Untitled test"}\nWrong: ${nums("wrong")}\nBlank: ${nums("skipped")}`;
    try {
      await navigator.clipboard.writeText(text);
      toast("Copied the question numbers to revise", "success");
    } catch {
      toast("Copying isn’t allowed in this browser", "error");
    }
  };

  const retake = async () => {
    if (app.sheet && !(await confirm({ title: "Replace the test in progress?", body: "Its answers will be lost.", confirmLabel: "Replace", tone: "danger" }))) return;
    app.startTest(config);
  };

  return (
    <div className="mq-stack-lg">
      <Stepper step={3} />

      <div className={`mq-result ${r.passed ? "passed" : "failed"}`}>
        {r.passed && <Confetti />}
        <ScoreRing percent={r.percent} passed={r.passed}>
          <span className="mq-ring-pct">{Math.round(animatedPct)}%</span>
          <span className="mq-ring-sub">score</span>
        </ScoreRing>
        <div className="mq-result-copy">
          <span className="mq-muted">
            {config.name || "Untitled test"} · {formatDateTime(attempt.finishedAt)}
          </span>
          <h3 className="mq-result-title">
            {r.passed ? "Passed." : "Below the pass mark."}{" "}
            <span>
              {formatNumber(animatedTotal)} / {formatNumber(r.max)} marks
            </span>
          </h3>
          <p className="mq-lead">
            {r.passed
              ? `You cleared the ${config.passPercent}% pass mark${r.percent - config.passPercent >= 1 ? ` by ${formatNumber(r.percent - config.passPercent)} points` : ""}.`
              : `You need ${formatNumber((r.max * config.passPercent) / 100 - r.total)} more marks to reach the ${config.passPercent}% pass mark.`}
          </p>
          <div className="mq-split" role="img" aria-label={`${r.right + r.bonus} correct, ${r.wrong} wrong, ${r.skipped} blank`}>
            {r.right + r.bonus > 0 && <i className="ok" style={{ width: `${((r.right + r.bonus) / keyed) * 100}%` }} />}
            {r.wrong > 0 && <i className="bad" style={{ width: `${(r.wrong / keyed) * 100}%` }} />}
            {r.skipped > 0 && <i className="skip" style={{ width: `${(r.skipped / keyed) * 100}%` }} />}
          </div>
          <ul className="mq-legend">
            <li><i className="mq-lg ok" /> Correct {r.right + r.bonus}</li>
            <li><i className="mq-lg bad" /> Wrong {r.wrong}</li>
            <li><i className="mq-lg skip" /> Blank {r.skipped}</li>
          </ul>
          {r.unkeyed > 0 && (
            <p className="mq-notice slim">
              <Icon name="info" size={18} />
              <span>
                {plural(r.unkeyed, "question")} without a key {r.unkeyed > 1 ? "are" : "is"} left out of the score.{" "}
                <button type="button" className="mq-link" onClick={() => app.navigate("key")}>
                  Add the key
                </button>
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="mq-stat-grid six">
        <StatCard icon="check" tone="success" label="Correct" value={`${r.right}${r.bonus ? ` +${r.bonus}` : ""}`} sub={`+${formatNumber(r.gained)} marks${r.bonus ? " (incl. bonus)" : ""}`} />
        <StatCard icon="x" tone="danger" label="Wrong" value={r.wrong} sub={config.negativePercent ? `−${formatNumber(r.lost)} marks` : "No penalty"} />
        <StatCard icon="minus" tone="neutral" label="Blank" value={r.skipped} sub={r.skipped && !config.negativePercent ? "Free marks missed" : "No marks"} />
        <StatCard icon="target" label="Accuracy" value={`${attempted ? Math.round((r.right / attempted) * 100) : 0}%`} sub="of attempted questions" />
        <StatCard
          icon="clock"
          tone="warning"
          label="Time used"
          value={formatClock(attempt.timeMs)}
          sub={limitMs ? (attempt.timeMs > limitMs ? `Over the ${formatDuration(limitMs)} limit` : `of ${formatDuration(limitMs)}`) : "No limit"}
        />
        <StatCard icon="bolt" tone="neutral" label="Pace" value={attempted ? `${Math.round(attempt.timeMs / 1000 / attempted)} s` : "—"} sub="per answered question" />
      </div>

      <div className="mq-two-col">
        {config.sections.length > 1 && (
          <div className="mq-card">
            <h4 className="mq-card-title">By section</h4>
            <div className="mq-section-bars">
              {config.sections.map((s, i) => {
                const t = r.sections[i];
                const pct = t.max ? Math.max(0, (t.total / t.max) * 100) : 0;
                return (
                  <div key={i} className="mq-section-bar">
                    <div className="mq-section-bar-head">
                      <b>{sectionLabel(s, i)}</b>
                      <span>
                        {formatNumber(t.total)} / {formatNumber(t.max)}
                      </span>
                    </div>
                    <div className="mq-progress">
                      <i style={{ width: `${pct}%` }} />
                    </div>
                    <small className="mq-muted">
                      {t.right} correct · {t.wrong} wrong · {t.skipped} blank
                    </small>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <GuessInsight attempt={attempt} r={r} />
      </div>

      <div className="mq-card">
        <div className="mq-review-head">
          <div>
            <h4 className="mq-card-title">Checked answer sheet</h4>
            <p className="mq-hint">Your answer is filled in: green when correct, red when wrong. The correct answer has a green ring.</p>
          </div>
          <div className="mq-review-actions">
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm" onClick={copyRevisionList}>
              <Icon name="copy" size={16} /> Copy revision list
            </button>
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm" onClick={() => app.navigate("key")}>
              <Icon name="edit" size={16} /> Edit key
            </button>
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm" onClick={retake}>
              <Icon name="refresh" size={16} /> Retake format
            </button>
          </div>
        </div>
        <div className="mq-tabs" role="tablist" aria-label="Filter questions">
          {FILTERS.map(([f, label]) => (
            <button key={f} type="button" role="tab" aria-selected={filter === f} className="mq-tab" onClick={() => setFilter(f)}>
              {label} <span className="mq-tab-count">{counts[f]}</span>
            </button>
          ))}
        </div>
        {shown.length ? (
          <Blocks
            questions={shown}
            renderRow={(q) => (
              <ReviewRow
                key={q.index}
                question={q}
                letters={letters}
                mine={attempt.answers[q.index]}
                correct={attempt.key?.[q.index]}
                status={statusOf(q.index)}
                guessed={!!attempt.guesses[q.index]}
              />
            )}
          />
        ) : (
          <p className="mq-empty-line">{EMPTY[filter]}</p>
        )}
      </div>

      <div className="mq-center-actions">
        <button type="button" className="mq-btn mq-btn-secondary mq-btn-lg" onClick={() => app.navigate("history")}>
          <Icon name="chart" size={18} /> See all results
        </button>
        <button type="button" className="mq-btn mq-btn-primary mq-btn-lg" onClick={() => app.navigate("setup")}>
          <Icon name="plus" size={18} /> Start another test
        </button>
      </div>
    </div>
  );
}

function GuessInsight({ attempt, r }) {
  const { config } = attempt;
  const g = r.guesses;
  const neg = config.negativePercent;
  const net = g.gained - g.lost;
  return (
    <div className="mq-card">
      <div className="mq-card-title-row">
        <span className="mq-soft-icon warning">
          <Icon name="help" size={20} />
        </span>
        <h4 className="mq-card-title">Guessing analysis</h4>
      </div>
      {g.count ? (
        <div className="mq-figures">
          <div>
            <b>{Math.round((g.right / g.count) * 100)}%</b>
            <span>of {plural(g.count, "guess", "guesses")} correct</span>
          </div>
          {r.sure.count > 0 && (
            <div>
              <b>{Math.round((r.sure.right / r.sure.count) * 100)}%</b>
              <span>of confident answers correct</span>
            </div>
          )}
          <div>
            <b className={net >= 0 ? "mq-text-success" : "mq-text-danger"}>
              {net >= 0 ? "+" : ""}
              {formatNumber(net)}
            </b>
            <span>net marks from guesses</span>
          </div>
        </div>
      ) : (
        <p className="mq-muted mq-mb">
          Next time, tap <b>?</b> beside answers you’re unsure of. This panel will then show whether guessing earns or costs you marks.
        </p>
      )}
      <p className="mq-hint">
        {neg
          ? `With ${formatNegative(neg)} negative marking, a guess pays off on average if you’re right more than ${Math.round(breakEvenAccuracy(neg) * 100)}% of the time. A blind guess among ${config.options} options is right ${Math.round(100 / config.options)}% of the time; ruling out one option raises that to ${Math.round(100 / (config.options - 1))}%.`
          : "This format has no negative marking, so never leave a bubble blank."}
      </p>
    </div>
  );
}