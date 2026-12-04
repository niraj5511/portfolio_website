import { useMemo, useRef } from "react";
import { useApp } from "../AppState.jsx";
import { useConfirm, useToast } from "../components/feedback.jsx";
import { ScoreChart } from "../components/graphics.jsx";
import { Badge, EmptyState, Icon, PageHeader, StatCard } from "../components/ui.jsx";
import { formatClock, formatDateTime, formatNumber, hasKey } from "../lib/exam.js";
import { scoreAttempt } from "../lib/scoring.js";
import { attemptsToCsv, downloadText, makeBackup, readBackup } from "../lib/storage.js";

/** YYYY-MM-DD in local time, for file names. */
const today = () => new Date().toLocaleDateString("en-CA");

export default function HistoryScreen() {
  const app = useApp();
  const confirm = useConfirm();
  const toast = useToast();
  const fileInput = useRef(null);
  const { attempts } = app;

  const checked = useMemo(() => attempts.filter(hasKey), [attempts]);
  const stats = useMemo(() => {
    if (!checked.length) return null;
    const scores = checked.map(scoreAttempt);
    const pct = scores.map((s) => s.percent);
    return {
      count: checked.length,
      avg: pct.reduce((t, x) => t + x, 0) / pct.length,
      best: Math.max(...pct),
      passRate: (scores.filter((s) => s.passed).length / scores.length) * 100,
      totalTime: checked.reduce((t, a) => t + a.timeMs, 0),
    };
  }, [checked]);

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const added = await app.importAttempts(readBackup(await file.text()));
      toast(added ? `Restored ${added} test${added > 1 ? "s" : ""}` : "Nothing new in that backup", added ? "success" : "info");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Couldn’t read that file", "error");
    }
  };

  const onDelete = async (id, label) => {
    if (await confirm({ title: "Delete this test?", body: `${label}. This can’t be undone.`, confirmLabel: "Delete", tone: "danger" })) {
      await app.removeAttempt(id);
      toast("Test deleted");
    }
  };

  return (
    <div className="mq-stack-lg">
      <PageHeader
        title="Results history"
        subtitle="Every submitted test, newest first. Back up now and then: history is stored only in this browser."
        actions={
          <>
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm" disabled={!attempts.length} onClick={() => downloadText(`mcq-results-${today()}.csv`, attemptsToCsv(attempts), "text/csv")}>
              <Icon name="download" size={16} /> Export CSV
            </button>
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm" disabled={!attempts.length} onClick={() => downloadText(`mcq-backup-${today()}.json`, makeBackup(attempts), "application/json")}>
              <Icon name="download" size={16} /> Back up
            </button>
            <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm" onClick={() => fileInput.current?.click()}>
              <Icon name="upload" size={16} /> Restore
            </button>
            <input ref={fileInput} type="file" accept="application/json,.json" hidden onChange={onImport} />
          </>
        }
      />

      {app.storageError && (
        <p className="mq-notice danger">
          <Icon name="alert" size={18} /> {app.storageError}
        </p>
      )}

      {!app.historyLoaded ? (
        <div className="mq-card mq-skeleton" aria-busy="true" aria-label="Loading history" />
      ) : !attempts.length ? (
        <EmptyState
          icon="chart"
          title="No results yet"
          action={
            <button type="button" className="mq-btn mq-btn-primary" onClick={() => app.navigate("setup")}>
              <Icon name="plus" size={18} /> Start your first test
            </button>
          }
        >
          Once you submit a test and enter its key, your scores and trend will appear here.
        </EmptyState>
      ) : (
        <>
          {stats && (
            <>
              <div className="mq-stat-grid">
                <StatCard icon="file" label="Tests checked" value={stats.count} sub={`${formatClock(stats.totalTime)} practised`} />
                <StatCard icon="target" tone="neutral" label="Average score" value={`${Math.round(stats.avg)}%`} />
                <StatCard icon="trophy" tone="success" label="Best score" value={`${Math.round(stats.best)}%`} />
                <StatCard icon="check" tone="warning" label="Pass rate" value={`${Math.round(stats.passRate)}%`} sub="of checked tests" />
              </div>
              <div className="mq-card">
                <h4 className="mq-card-title">Score trend</h4>
                <ScoreChart attempts={checked} />
              </div>
            </>
          )}

          <div className="mq-card flush">
            <table className="mq-table">
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Score</th>
                  <th className="num">Correct / wrong / blank</th>
                  <th className="num">Time</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => {
                  const keyed = hasKey(a);
                  const r = scoreAttempt(a);
                  const name = a.config.name || "Untitled test";
                  return (
                    <tr key={a.id}>
                      <td data-label="Test">
                        <b>{name}</b>
                        <small>{formatDateTime(a.finishedAt)}</small>
                      </td>
                      <td data-label="Score">
                        {keyed ? (
                          <div className="mq-score-cell">
                            <span>
                              <b>{formatNumber(r.total)}</b> / {formatNumber(r.max)}
                            </span>
                            <div className="mq-mini-bar">
                              <i className={r.passed ? "ok" : "bad"} style={{ width: `${Math.max(0, r.percent)}%` }} />
                            </div>
                          </div>
                        ) : (
                          <span className="mq-muted">—</span>
                        )}
                      </td>
                      <td data-label="C / W / B" className="num">
                        {keyed ? `${r.right} / ${r.wrong} / ${r.skipped}` : `${Object.keys(a.answers).length} answered`}
                      </td>
                      <td data-label="Time" className="num">
                        {formatClock(a.timeMs)}
                      </td>
                      <td data-label="Status">
                        {keyed ? (
                          <Badge tone={r.passed ? "success" : "danger"}>
                            {r.passed ? "Passed" : "Below pass"} · {Math.round(r.percent)}%
                          </Badge>
                        ) : (
                          <Badge tone="warning">Key pending</Badge>
                        )}
                      </td>
                      <td className="mq-row-actions">
                        <button type="button" className={`mq-btn mq-btn-sm ${keyed ? "mq-btn-secondary" : "mq-btn-primary"}`} onClick={() => app.openAttempt(a.id)}>
                          {keyed ? "Review" : "Add key"}
                        </button>
                        <button type="button" className="mq-icon-btn" aria-label={`Delete ${name}`} title="Delete" onClick={() => onDelete(a.id, `${name}, ${formatDateTime(a.finishedAt)}`)}>
                          <Icon name="trash" size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}