import { useMemo } from "react";
import { useApp } from "../AppState.jsx";
import { useConfirm } from "../components/feedback.jsx";
import { HeroIllustration } from "../components/graphics.jsx";
import { Badge, EmptyState, Icon, StatCard } from "../components/ui.jsx";
import { PRESETS, configFromPreset, formatClock, formatDateTime, formatNumber, hasKey, totalQuestions } from "../lib/exam.js";
import { scoreAttempt } from "../lib/scoring.js";

const STEPS = [
  { icon: "layers", title: "Choose a format", text: "Pick the NEC licence format, a Lok Sewa paper, or build your own sections, marks, timer and negative marking." },
  { icon: "target", title: "Fill the sheet", text: "Solve from your book or PDF and tap the bubbles. Mark the answers you are unsure of as guesses." },
  { icon: "trophy", title: "Check and improve", text: "Paste the answer key to get your score, a section breakdown, guessing analysis and a list to revise." },
];

export default function HomeScreen() {
  const app = useApp();
  const confirm = useConfirm();
  const checked = useMemo(() => app.attempts.filter(hasKey), [app.attempts]);

  const stats = useMemo(() => {
    if (!checked.length) return null;
    const scores = checked.map(scoreAttempt);
    const pct = scores.map((s) => s.percent);
    const avg = (xs) => xs.reduce((t, x) => t + x, 0) / xs.length;
    const recent = pct.slice(0, 5);
    const before = pct.slice(5, 10);
    return {
      count: checked.length,
      avg: avg(pct),
      best: Math.max(...pct),
      passed: scores.filter((s) => s.passed).length,
      trend: before.length ? avg(recent) - avg(before) : null,
    };
  }, [checked]);

  const quickStart = async () => {
    if (app.sheet && !(await confirm({ title: "Replace the test in progress?", body: "Its answers will be lost.", confirmLabel: "Replace", tone: "danger" }))) return;
    app.startTest(configFromPreset(PRESETS[0]));
  };

  return (
    <div className="mq-stack-lg">
      <div className="mq-hero">
        <div className="mq-hero-copy">
          <span className="mq-pill">
            <Icon name="sparkle" size={16} /> Exam practice, without the paper
          </span>
          <h3>
            Practise MCQ exams <span>the way you’ll sit them.</span>
          </h3>
          <p className="mq-lead">
            A digital OMR answer sheet with a real exam clock. Fill bubbles as you solve, paste the answer key, and see exactly where your marks go.
          </p>
          <div className="mq-hero-actions">
            <button type="button" className="mq-btn mq-btn-primary mq-btn-lg" onClick={() => app.navigate("setup")}>
              <Icon name="plus" size={18} /> Start a new test
            </button>
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-lg" onClick={quickStart}>
              <Icon name="bolt" size={18} /> Quick start: NEC 100 × 1
            </button>
          </div>
          <ul className="mq-hero-points">
            <li><Icon name="check" size={16} /> No sign-up</li>
            <li><Icon name="check" size={16} /> Works on phone and laptop</li>
            <li><Icon name="check" size={16} /> Data stays on your device</li>
          </ul>
        </div>
        <div className="mq-hero-visual">
          <HeroIllustration />
        </div>
      </div>

      {app.sheet && (
        <div className="mq-resume">
          <span className="mq-resume-icon">
            <Icon name="clock" size={22} />
          </span>
          <div className="mq-resume-text">
            <b>Test in progress: {app.sheet.config.name || "Untitled test"}</b>
            <span className="mq-muted">
              {Object.keys(app.sheet.answers).length} of {totalQuestions(app.sheet.config)} answered · {formatClock(app.sheet.elapsedMs)} used · clock paused
            </span>
          </div>
          <button type="button" className="mq-btn mq-btn-primary" onClick={app.resumeTest}>
            <Icon name="play" size={16} /> Resume
          </button>
        </div>
      )}

      {stats && (
        <div className="mq-stat-grid" aria-label="Your progress">
          <StatCard icon="file" label="Tests checked" value={stats.count} sub={`${stats.passed} passed`} />
          <StatCard icon="target" label="Average score" value={`${Math.round(stats.avg)}%`} tone="neutral" />
          <StatCard icon="trophy" label="Best score" value={`${Math.round(stats.best)}%`} tone="success" />
          <StatCard
            icon="chart"
            label="Recent trend"
            tone={stats.trend === null ? "neutral" : stats.trend >= 0 ? "success" : "danger"}
            value={stats.trend === null ? "—" : `${stats.trend >= 0 ? "+" : ""}${formatNumber(stats.trend)} pts`}
            sub={stats.trend === null ? "after 6+ tests" : "last 5 vs previous 5"}
          />
        </div>
      )}

      <div>
        <h4 className="mq-section-title">How it works</h4>
        <div className="mq-steps">
          {STEPS.map((s, i) => (
            <article key={s.title} className="mq-step-card" style={{ animationDelay: `${i * 80}ms` }}>
              <span className="mq-step-icon">
                <Icon name={s.icon} size={22} />
              </span>
              <span className="mq-step-no">Step {i + 1}</span>
              <h4>{s.title}</h4>
              <p className="mq-muted">{s.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <div className="mq-section-row">
          <h4 className="mq-section-title">Recent tests</h4>
          {app.attempts.length > 0 && (
            <button type="button" className="mq-btn mq-btn-ghost" onClick={() => app.navigate("history")}>
              View all <Icon name="arrowRight" size={16} />
            </button>
          )}
        </div>
        {app.attempts.length === 0 ? (
          <EmptyState
            icon="file"
            title="No tests yet"
            action={
              <button type="button" className="mq-btn mq-btn-primary" onClick={() => app.navigate("setup")}>
                Set up your first test
              </button>
            }
          >
            Finished tests appear here with their scores.
          </EmptyState>
        ) : (
          <div className="mq-recent">
            {app.attempts.slice(0, 3).map((a) => {
              const keyed = hasKey(a);
              const r = scoreAttempt(a);
              return (
                <button key={a.id} type="button" className="mq-recent-item" onClick={() => app.openAttempt(a.id)}>
                  <span className={`mq-recent-score ${keyed ? (r.passed ? "pass" : "fail") : "pending"}`}>{keyed ? `${Math.round(r.percent)}%` : "—"}</span>
                  <span className="mq-recent-text">
                    <b>{a.config.name || "Untitled test"}</b>
                    <small>{formatDateTime(a.finishedAt)}</small>
                  </span>
                  {keyed ? <Badge tone={r.passed ? "success" : "danger"}>{r.passed ? "Passed" : "Below pass"}</Badge> : <Badge tone="warning">Key pending</Badge>}
                  <Icon name="arrowRight" size={18} className="mq-recent-arrow" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}