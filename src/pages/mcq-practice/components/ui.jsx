// Small shared UI pieces: icons, stepper, headings, stat cards, badges,
// number input and the error boundary.
import { Component, useState } from "react";

/* ---------- icons (inline SVG, 24×24, stroke) ---------- */

const PATHS = {
  home: (<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>),
  plus: <path d="M12 5v14M5 12h14" />,
  play: <path d="M7 4.5v15l12-7.5z" />,
  pause: <path d="M8.5 5v14M15.5 5v14" />,
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  minus: <path d="M5 12h14" />,
  help: (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6" /><path d="M12 17h.01" /></>),
  info: (<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>),
  alert: (<><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17h.01" /></>),
  keyboard: (<><rect x="2.5" y="6" width="19" height="12" rx="2" /><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9" /></>),
  upload: (<><path d="M12 15V4M7 9l5-5 5 5" /><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" /></>),
  download: (<><path d="M12 4v11M7 10l5 5 5-5" /><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" /></>),
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />,
  copy: (<><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" /></>),
  edit: (<><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></>),
  refresh: (<><path d="M20 11a8 8 0 0 0-14.6-4.5L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.6 4.5L20 16" /><path d="M20 20v-4h-4" /></>),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  flag: <path d="M5 21V4M5 4h13l-3 4.5 3 4.5H5" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>),
  trophy: (<><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4" /><path d="M12 13v4M8 20h8M9.5 17h5" /></>),
  file: (<><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>),
  grid: (<><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>),
  sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />,
  exit: (<><path d="M14 4h5v16h-5" /><path d="M10 8l-4 4 4 4M6 12h10" /></>),
  chart: (<><path d="M4 4v16h16" /><path d="m7 14 4-4 3 3 5-6" /></>),
  bolt: <path d="M13 3 5 14h6l-1 7 8-11h-6z" />,
  layers: (<><path d="m12 3 9 5-9 5-9-5z" /><path d="m3 13 9 5 9-5" /></>),
};

export function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      className={`mq-ic ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

/* ---------- layout bits ---------- */

const STEPS = ["Set up", "Answer", "Enter key", "Results"];

/** Progress through the four stages of a test. `step` is 0–3. */
export function Stepper({ step }) {
  return (
    <ol className="mq-stepper" aria-label="Progress">
      {STEPS.map((label, i) => (
        <li key={label} className={i < step ? "done" : i === step ? "active" : ""} aria-current={i === step ? "step" : undefined}>
          <span className="mq-step-dot">{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
          <span className="mq-step-label">{label}</span>
        </li>
      ))}
    </ol>
  );
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="mq-page-header">
      <div>
        <h3 className="mq-title">{title}</h3>
        {subtitle && <p className="mq-muted">{subtitle}</p>}
      </div>
      {actions && <div className="mq-page-actions">{actions}</div>}
    </div>
  );
}

/** tone: 'primary' | 'success' | 'danger' | 'warning' | 'neutral' */
export function StatCard({ icon, label, value, sub, tone = "primary" }) {
  return (
    <div className="mq-stat">
      <span className={`mq-stat-icon mq-tone-${tone}`}>
        <Icon name={icon} size={20} />
      </span>
      <div>
        <div className="mq-stat-label">{label}</div>
        <div className="mq-stat-value">{value}</div>
        {sub && <div className="mq-stat-sub">{sub}</div>}
      </div>
    </div>
  );
}

export function EmptyState({ icon, title, children, action }) {
  return (
    <div className="mq-empty">
      <span className="mq-empty-icon">
        <Icon name={icon} size={28} />
      </span>
      <h4>{title}</h4>
      {children && <p className="mq-muted">{children}</p>}
      {action}
    </div>
  );
}

export function Badge({ tone, children }) {
  return <span className={`mq-badge mq-tone-${tone}`}>{children}</span>;
}

/* ---------- number input ---------- */

/**
 * Number input that keeps the raw text while typing, so "0." or an empty box
 * don't jump back to 0 mid-edit. Syncs when the value changes from outside
 * (e.g. picking a preset).
 */
export function NumberField({ value, onChange, ...rest }) {
  const [text, setText] = useState(String(value));
  const [synced, setSynced] = useState(value);
  if (value !== synced) {
    setSynced(value);
    if (Number(text) !== value) setText(String(value));
  }
  return (
    <input
      {...rest}
      type="number"
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        const n = parseFloat(e.target.value);
        onChange(Number.isFinite(n) ? n : 0);
      }}
    />
  );
}

/* ---------- error boundary ---------- */

/** Keeps a crash in this page from blanking the rest of the portfolio. */
export class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("MCQ Practice crashed:", error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mq-crash">
        <h3 className="mq-title">Something went wrong</h3>
        <p className="mq-muted">Your saved tests are safe in this browser. Reloading usually fixes this.</p>
        <button type="button" className="mq-btn mq-btn-primary" onClick={() => window.location.reload()}>
          Reload page
        </button>
      </div>
    );
  }
}