import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "../AppState.jsx";
import { useConfirm, useToast } from "../components/feedback.jsx";
import { OmrRow, QuestionPalette, SectionedGrid } from "../components/sheet.jsx";
import { Icon } from "../components/ui.jsx";
import { useAnswerKeys, useNow, useScrollToRow } from "../hooks.js";
import { buildQuestions, formatClock, optionLetters, plural, sheetElapsed } from "../lib/exam.js";

const TEN_MIN = 10 * 60_000;

export default function SheetScreen({ sheet }) {
  const app = useApp();
  const confirm = useConfirm();
  const toast = useToast();
  const { config } = sheet;
  const questions = useMemo(() => buildQuestions(config), [config]);
  const letters = optionLetters(config);
  const [current, setCurrent] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const running = sheet.runningSince !== null;

  // ---- clock ----
  const now = useNow(1000, running);
  const elapsed = sheetElapsed(sheet, now);
  const limit = config.minutes * 60_000;
  const left = limit - elapsed;
  const warned = useRef({ ten: false, up: false });
  useEffect(() => {
    if (!limit || !running) return;
    if (left < 0 && !warned.current.up) {
      warned.current.up = true;
      toast("Time’s up. Submit when ready; extra time is recorded.", "error");
    } else if (left >= 0 && left < TEN_MIN && limit > TEN_MIN && !warned.current.ten) {
      warned.current.ten = true;
      toast("10 minutes left");
    }
  }, [left, limit, running, toast]);

  const clockText = limit ? (left >= 0 ? formatClock(left) : `+${formatClock(-left)}`) : formatClock(elapsed);
  const clockTone = limit && left < 0 ? " over" : limit && left < TEN_MIN ? " low" : "";
  const clockLabel = limit ? (left >= 0 ? "Time left" : "Over time") : "Time used";

  // ---- answering ----
  const onFocusRow = useCallback((i) => setCurrent(i), []);
  const jumpTo = useCallback((i) => {
    setCurrent(i);
    setPaletteOpen(false);
    document.getElementById(`mq-q-${i}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, []);

  useAnswerKeys({
    enabled: running,
    total: questions.length,
    letters,
    current,
    setCurrent,
    onLetter: app.setAnswer,
    onClear: (i) => app.setAnswer(i, null),
    extra: { f: app.toggleGuess, F: app.toggleGuess, "?": app.toggleGuess },
  });
  useScrollToRow(current);

  const answered = Object.keys(sheet.answers).length;
  const progress = questions.length ? (answered / questions.length) * 100 : 0;

  const onSubmit = async () => {
    const blank = questions.length - answered;
    const ok = await confirm({
      title: "Submit your answers?",
      body: `${blank ? `${plural(blank, "question")} still blank. ` : "Every question is answered. "}You won’t be able to change answers after submitting.`,
      confirmLabel: "Submit",
      cancelLabel: "Keep going",
    });
    if (ok) await app.submitTest();
  };

  const palette = <QuestionPalette questions={questions} answers={sheet.answers} guesses={sheet.guesses} current={current} onJump={jumpTo} />;

  return (
    <>
      <div className="mq-testbar">
        <div className="mq-testbar-inner">
          <div className="mq-test-title">
            <b>{config.name || "Untitled test"}</b>
            <span>
              {answered} / {questions.length} answered
            </span>
          </div>
          <div className="mq-progress" role="progressbar" aria-label="Questions answered" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={answered}>
            <i style={{ width: `${progress}%` }} />
          </div>
          <div className={`mq-timer${clockTone}`} title={clockLabel}>
            <Icon name="clock" size={18} />
            <span className="mq-timer-text">{clockText}</span>
            <span className="mq-sr-only">{clockLabel}</span>
          </div>
          <div className="mq-test-actions">
            <button type="button" className="mq-icon-btn bordered" onClick={app.togglePause} aria-label="Pause" title="Pause">
              <Icon name="pause" size={18} />
            </button>
            <button type="button" className="mq-icon-btn bordered mq-only-narrow" onClick={() => setPaletteOpen(true)} aria-label="Question overview" title="Question overview">
              <Icon name="grid" size={18} />
            </button>
            <button type="button" className="mq-btn mq-btn-secondary mq-hide-xs" onClick={() => app.navigate("home")} title="Save and leave; the clock pauses">
              <Icon name="exit" size={18} /> Save &amp; exit
            </button>
            <button type="button" className="mq-btn mq-btn-primary" onClick={onSubmit}>
              Submit
            </button>
          </div>
        </div>
      </div>

      <div className="mq-sheet-layout">
        <div>
          <div className="mq-tip">
            <Icon name="info" size={18} />
            <span>
              Tap a bubble to fill it; tap again to clear. Use <b className="mq-tip-q">?</b> to mark answers you’re unsure of, and the results will show whether guessing is helping you.
            </span>
          </div>
          <SectionedGrid
            config={config}
            questions={questions}
            renderRow={(q) => (
              <OmrRow
                key={q.index}
                question={q}
                letters={letters}
                selected={sheet.answers[q.index]}
                variant="answer"
                flagged={!!sheet.guesses[q.index]}
                isCurrent={q.index === current}
                onPick={app.toggleAnswer}
                onFlag={app.toggleGuess}
                onFocusRow={onFocusRow}
              />
            )}
          />
        </div>

        <aside className="mq-sheet-side">
          <div className="mq-card mq-side-card">
            <h4 className="mq-card-title">Overview</h4>
            {palette}
            <button type="button" className="mq-btn mq-btn-primary mq-btn-block" onClick={onSubmit}>
              Submit answers
            </button>
          </div>
        </aside>
      </div>

      {paletteOpen && (
        <div className="mq-drawer-backdrop" onClick={() => setPaletteOpen(false)}>
          <div className="mq-drawer" role="dialog" aria-modal="true" aria-label="Question overview" onClick={(e) => e.stopPropagation()}>
            <div className="mq-drawer-head">
              <h4 className="mq-card-title">Overview</h4>
              <button type="button" className="mq-icon-btn" aria-label="Close" onClick={() => setPaletteOpen(false)}>
                <Icon name="x" />
              </button>
            </div>
            {palette}
          </div>
        </div>
      )}

      {!running && (
        <div className="mq-pause">
          <div className="mq-pause-card">
            <span className="mq-pause-icon">
              <Icon name="pause" size={28} />
            </span>
            <h3>Test paused</h3>
            <p className="mq-muted">
              The clock is stopped and the sheet is hidden. {clockLabel}: {clockText}
            </p>
            <button type="button" className="mq-btn mq-btn-primary mq-btn-lg" onClick={app.togglePause} autoFocus>
              <Icon name="play" size={18} /> Resume
            </button>
          </div>
        </div>
      )}
    </>
  );
}