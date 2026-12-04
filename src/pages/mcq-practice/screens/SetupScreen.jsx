import { useApp } from "../AppState.jsx";
import { useConfirm, useToast } from "../components/feedback.jsx";
import { Icon, NumberField, PageHeader, Stepper } from "../components/ui.jsx";
import {
  CUSTOM_PRESET_ID,
  OPTION_LETTERS,
  PRESETS,
  configFromPreset,
  formatClock,
  formatDuration,
  formatNegative,
  formatNumber,
  fullMarks,
  totalQuestions,
  validateConfig,
} from "../lib/exam.js";

const NEGATIVE_CHOICES = [0, 10, 20, 25, 33.33, 50];
const PRESET_CHOICES = [...PRESETS, { id: CUSTOM_PRESET_ID, icon: "edit", label: "Custom", note: "Your own sections and rules" }];

export default function SetupScreen() {
  const app = useApp();
  const confirm = useConfirm();
  const toast = useToast();
  const { config, presetId } = app.setup;

  /** Any change except the name switches the highlighted preset to Custom. */
  const update = (patch) => {
    const onlyName = Object.keys(patch).every((k) => k === "name");
    app.updateSetup({ presetId: onlyName ? presetId : CUSTOM_PRESET_ID, config: { ...config, ...patch } });
  };
  const updateSection = (i, patch) => update({ sections: config.sections.map((s, j) => (j === i ? { ...s, ...patch } : s)) });

  const pickPreset = (id) => {
    const p = PRESETS.find((x) => x.id === id);
    app.updateSetup({ presetId: id, config: p ? configFromPreset(p, config.name) : config });
  };

  const onStart = async (e) => {
    e.preventDefault();
    const error = validateConfig(config);
    if (error) return toast(error, "error");
    if (app.sheet && !(await confirm({ title: "Replace the test in progress?", body: "Its answers will be lost.", confirmLabel: "Replace", tone: "danger" }))) return;
    app.startTest(config);
  };

  const onDiscard = async () => {
    if (await confirm({ title: "Discard the test in progress?", body: "The answers you filled in will be lost.", confirmLabel: "Discard", tone: "danger" })) app.discardTest();
  };

  const fm = fullMarks(config);
  const facts = [
    ["file", "Questions", String(totalQuestions(config))],
    ["trophy", "Full marks", formatNumber(fm)],
    ["clock", "Time limit", config.minutes ? formatDuration(config.minutes * 60000) : "No limit"],
    ["minus", "Negative marking", config.negativePercent ? `${formatNegative(config.negativePercent)} per wrong` : "None"],
    ["target", "Pass mark", `${config.passPercent}% (${formatNumber((fm * config.passPercent) / 100)} marks)`],
  ];

  return (
    <div className="mq-stack-lg">
      <Stepper step={0} />
      <PageHeader title="Set up your test" subtitle="Start from a common exam format or build your own. Your last setup is remembered." />

      {app.sheet && (
        <div className="mq-notice">
          <Icon name="clock" size={20} />
          <span>
            You have a test in progress (<b>{app.sheet.config.name || "Untitled test"}</b>, {Object.keys(app.sheet.answers).length} answered,{" "}
            {formatClock(app.sheet.elapsedMs)} used).
          </span>
          <div className="mq-notice-actions">
            <button type="button" className="mq-btn mq-btn-ghost mq-btn-sm" onClick={onDiscard}>
              Discard
            </button>
            <button type="button" className="mq-btn mq-btn-primary mq-btn-sm" onClick={app.resumeTest}>
              Resume
            </button>
          </div>
        </div>
      )}

      <form className="mq-two-pane" onSubmit={onStart}>
        <div className="mq-stack-md">
          <div className="mq-card">
            <h4 className="mq-card-title">1. Exam format</h4>
            <div className="mq-presets" role="radiogroup" aria-label="Exam format">
              {PRESET_CHOICES.map((p) => (
                <button key={p.id} type="button" role="radio" aria-checked={presetId === p.id} className="mq-preset" onClick={() => pickPreset(p.id)}>
                  <span className="mq-preset-icon">
                    <Icon name={p.icon} size={20} />
                  </span>
                  <span>
                    <b>{p.label}</b>
                    <small>{p.note}</small>
                  </span>
                  <span className="mq-preset-check">
                    <Icon name="check" size={14} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mq-card">
            <h4 className="mq-card-title">2. Details</h4>
            <div className="mq-form-grid">
              <label className="mq-field mq-span-2">
                <span className="mq-label">Test name</span>
                <input value={config.name} maxLength={80} placeholder="e.g. Model set 3 or Chapter 5: Hydraulics" onChange={(e) => update({ name: e.target.value })} />
                <span className="mq-hint">Helps you find it later in History.</span>
              </label>

              <div className="mq-span-2">
                <span className="mq-label">Sections</span>
                <div className="mq-sections" role="table" aria-label="Sections">
                  <div className="mq-sections-row head" role="row">
                    <span role="columnheader">Name (optional)</span>
                    <span role="columnheader">Questions</span>
                    <span role="columnheader">Marks each</span>
                    <span />
                  </div>
                  {config.sections.map((s, i) => (
                    <div className="mq-sections-row" role="row" key={i}>
                      <input value={s.name} placeholder={`Section ${OPTION_LETTERS[i] ?? i + 1}`} aria-label={`Section ${i + 1} name`} onChange={(e) => updateSection(i, { name: e.target.value })} />
                      <NumberField min={1} max={500} inputMode="numeric" aria-label={`Section ${i + 1} questions`} value={s.count} onChange={(count) => updateSection(i, { count })} />
                      <NumberField min={0.25} step={0.25} inputMode="decimal" aria-label={`Section ${i + 1} marks each`} value={s.marks} onChange={(marks) => updateSection(i, { marks })} />
                      <button
                        type="button"
                        className="mq-icon-btn"
                        aria-label={`Remove section ${i + 1}`}
                        disabled={config.sections.length === 1}
                        onClick={() => update({ sections: config.sections.filter((_, j) => j !== i) })}
                      >
                        <Icon name="trash" size={18} />
                      </button>
                    </div>
                  ))}
                </div>
                <button type="button" className="mq-btn mq-btn-ghost mq-btn-sm" onClick={() => update({ sections: [...config.sections, { name: "", count: 10, marks: 1 }] })}>
                  <Icon name="plus" size={16} /> Add section
                </button>
              </div>

              <div className="mq-field">
                <span className="mq-label">Options per question</span>
                <div className="mq-segmented">
                  {[4, 5].map((o) => (
                    <button key={o} type="button" aria-pressed={config.options === o} onClick={() => update({ options: o })}>
                      {o} options (A–{OPTION_LETTERS[o - 1]})
                    </button>
                  ))}
                </div>
              </div>

              <label className="mq-field">
                <span className="mq-label">Negative marking</span>
                <select value={config.negativePercent} onChange={(e) => update({ negativePercent: Number(e.target.value) })}>
                  {NEGATIVE_CHOICES.map((v) => (
                    <option key={v} value={v}>
                      {v ? `${formatNegative(v)} of the question’s marks` : "None"}
                    </option>
                  ))}
                </select>
              </label>

              <label className="mq-field">
                <span className="mq-label">Time limit (minutes)</span>
                <NumberField min={0} max={600} inputMode="numeric" value={config.minutes} onChange={(minutes) => update({ minutes })} />
                <span className="mq-hint">Set 0 for no clock.</span>
              </label>

              <label className="mq-field">
                <span className="mq-label">Pass mark (%)</span>
                <NumberField min={0} max={100} inputMode="numeric" value={config.passPercent} onChange={(passPercent) => update({ passPercent })} />
              </label>

              <label className="mq-field">
                <span className="mq-label">First question number</span>
                <NumberField min={1} inputMode="numeric" value={config.startNumber} onChange={(startNumber) => update({ startNumber })} />
                <span className="mq-hint">Use 41 to practise Q41 onwards of a set.</span>
              </label>
            </div>
          </div>
        </div>

        <aside className="mq-card mq-summary">
          <h4 className="mq-card-title">Summary</h4>
          <dl className="mq-facts">
            {facts.map(([icon, label, value]) => (
              <div key={label}>
                <dt>
                  <Icon name={icon} size={18} /> {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <button className="mq-btn mq-btn-primary mq-btn-lg mq-btn-block" type="submit">
            <Icon name="play" size={18} /> Start test
          </button>
          <p className="mq-hint mq-center">The clock starts right away. You can pause at any time.</p>
        </aside>
      </form>
    </div>
  );
}