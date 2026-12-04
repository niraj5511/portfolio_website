import { useCallback, useMemo, useState } from "react";
import { useApp } from "../AppState.jsx";
import { useToast } from "../components/feedback.jsx";
import { OmrRow, SectionedGrid } from "../components/sheet.jsx";
import { Icon, PageHeader, Stepper } from "../components/ui.jsx";
import { useAnswerKeys, useScrollToRow } from "../hooks.js";
import { buildQuestions, optionLetters, plural } from "../lib/exam.js";
import { parseKeyText } from "../lib/scoring.js";

export default function KeyScreen({ attempt }) {
  const app = useApp();
  const toast = useToast();
  const { config } = attempt;
  const key = attempt.key ?? {};
  const questions = useMemo(() => buildQuestions(config), [config]);
  const letters = optionLetters(config);
  const lastNumber = config.startNumber + questions.length - 1;

  const [current, setCurrent] = useState(0);
  const [text, setText] = useState("");
  const [fromNumber, setFromNumber] = useState(String(config.startNumber));

  const { toggleKeyValue, setKeyValue } = app;
  const onBonus = useCallback((i) => toggleKeyValue(i, "*"), [toggleKeyValue]);
  const onFocusRow = useCallback((i) => setCurrent(i), []);

  useAnswerKeys({
    enabled: true,
    total: questions.length,
    letters,
    current,
    setCurrent,
    onLetter: setKeyValue,
    onClear: (i) => setKeyValue(i, null),
    extra: {
      "*": (i) => {
        setKeyValue(i, "*");
        setCurrent(Math.min(questions.length - 1, i + 1));
      },
    },
  });
  useScrollToRow(current);

  const applyText = () => {
    const from = Math.min(Math.max(parseInt(fromNumber, 10) || config.startNumber, config.startNumber), lastNumber);
    const startIndex = from - config.startNumber;
    const result = parseKeyText(text, key, { startIndex, total: questions.length, options: config.options });
    if (!result.applied) return toast("No answer letters found in that text.", "error");
    app.replaceKey(result.key);
    setCurrent(Math.min(questions.length - 1, startIndex + result.applied));
    const notes = [
      `Applied ${plural(result.applied, "answer")} to Q${from}–Q${from + result.applied - 1}`,
      result.outOfRange ? `${result.outOfRange} letter(s) outside A–${letters.at(-1)} left blank` : "",
      result.extra ? `${result.extra} extra ignored` : "",
    ];
    toast(notes.filter(Boolean).join(" · "), "success");
  };

  const keyed = Object.keys(key).length;
  const pct = questions.length ? (keyed / questions.length) * 100 : 0;

  return (
    <div className="mq-stack-lg">
      <Stepper step={2} />
      <PageHeader
        title="Enter the answer key"
        subtitle={
          <>
            Answers submitted for <b>{config.name || "Untitled test"}</b>. Add the key now, or save and come back to it from History.
          </>
        }
      />

      <div className="mq-two-pane">
        <div className="mq-stack-md">
          <div className="mq-card">
            <div className="mq-card-title-row">
              <span className="mq-soft-icon">
                <Icon name="copy" size={20} />
              </span>
              <div>
                <h4 className="mq-card-title">Paste the whole key</h4>
                <p className="mq-hint">
                  Letters in order. Numbers, spaces and punctuation are ignored, so <code>1.a 2.c 3.b</code> works. Use <code>*</code> for a bonus question and <code>-</code> or <code>x</code> to skip one.
                </p>
              </div>
            </div>
            <textarea
              rows={3}
              placeholder="ACBDA BDCAB CADBB …"
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              value={text}
              onChange={(e) => setText(e.target.value)}
              aria-label="Answer key text"
            />
            <div className="mq-paste-actions">
              <label className="mq-inline-field">
                Starting at question
                <input type="number" inputMode="numeric" min={config.startNumber} max={lastNumber} value={fromNumber} onChange={(e) => setFromNumber(e.target.value)} />
              </label>
              <button type="button" className="mq-btn mq-btn-primary" onClick={applyText} disabled={!text.trim()}>
                <Icon name="check" size={18} /> Apply key
              </button>
            </div>
          </div>

          <div className="mq-card">
            <div className="mq-card-title-row">
              <span className="mq-soft-icon">
                <Icon name="target" size={20} />
              </span>
              <div>
                <h4 className="mq-card-title">Or tap the correct bubbles</h4>
                <p className="mq-hint">With a keyboard: press {letters.join(" ")} for each answer and it moves on. ★ marks a bonus question.</p>
              </div>
            </div>
            <div className="mq-key-sheet">
              <SectionedGrid
                config={config}
                questions={questions}
                renderRow={(q) => (
                  <OmrRow
                    key={q.index}
                    question={q}
                    letters={letters}
                    selected={key[q.index]}
                    variant="key"
                    flagged={key[q.index] === "*"}
                    isCurrent={q.index === current}
                    onPick={toggleKeyValue}
                    onFlag={onBonus}
                    onFocusRow={onFocusRow}
                  />
                )}
              />
            </div>
          </div>
        </div>

        <aside className="mq-card mq-summary">
          <h4 className="mq-card-title">Key progress</h4>
          <div className="mq-big-count">
            <b>{keyed}</b> / {questions.length}
          </div>
          <div className="mq-progress lg" role="progressbar" aria-label="Questions keyed" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={keyed}>
            <i style={{ width: `${pct}%` }} />
          </div>
          <p className="mq-hint">Questions without a key are left out of the score, so a partial key still works.</p>
          <button type="button" className="mq-btn mq-btn-primary mq-btn-lg mq-btn-block" disabled={!keyed} onClick={app.checkScore}>
            <Icon name="trophy" size={18} /> Check my score
          </button>
          <button type="button" className="mq-btn mq-btn-secondary mq-btn-block" onClick={app.saveForLater}>
            Save and add the key later
          </button>
        </aside>
      </div>
    </div>
  );
}