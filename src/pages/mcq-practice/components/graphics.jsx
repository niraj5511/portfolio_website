// Illustration and data graphics: hero sheet, score ring, confetti, trend chart.
import { useEffect, useState } from "react";
import { useElementWidth } from "../hooks.js";
import { formatNumber } from "../lib/exam.js";
import { scoreAttempt } from "../lib/scoring.js";

/** Animated answer sheet for the overview screen. Decorative only. */
export function HeroIllustration() {
  const rows = [0, 1, 2, 3, 4, 5];
  const filled = [1, 3, 0, 2, 3, 1]; // which bubble fills in each row
  return (
    <svg className="mq-hero-art" viewBox="0 0 440 360" role="img" aria-label="An answer sheet being filled in and scored">
      <defs>
        <linearGradient id="mq-hero-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--mq-primary)" stopOpacity="0.16" />
          <stop offset="1" stopColor="var(--mq-orange)" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="mq-hero-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--mq-primary)" />
          <stop offset="1" stopColor="var(--mq-purple)" />
        </linearGradient>
        <filter id="mq-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#0f172a" floodOpacity="0.14" />
        </filter>
      </defs>

      <circle cx="250" cy="180" r="160" fill="url(#mq-hero-bg)" />

      <g filter="url(#mq-shadow)">
        <rect x="70" y="36" width="250" height="296" rx="18" fill="var(--mq-surface)" />
      </g>
      <rect x="94" y="60" width="110" height="10" rx="5" fill="var(--mq-text)" opacity="0.85" />
      <rect x="94" y="78" width="70" height="8" rx="4" fill="var(--mq-muted)" opacity="0.5" />
      <rect x="252" y="58" width="46" height="22" rx="11" fill="var(--mq-primary-soft)" />
      <text x="275" y="73" textAnchor="middle" className="mq-art-chip">Q1–6</text>

      {rows.map((r) => (
        <g key={r} transform={`translate(94 ${112 + r * 36})`}>
          <text x="0" y="16" className="mq-art-num">{r + 1}</text>
          {[0, 1, 2, 3].map((c) => (
            <g key={c}>
              <circle cx={40 + c * 38} cy="11" r="12" fill="none" stroke="var(--mq-primary)" strokeOpacity="0.55" strokeWidth="1.6" />
              {filled[r] === c && (
                <circle className="mq-art-fill" style={{ animationDelay: `${0.35 + r * 0.45}s` }} cx={40 + c * 38} cy="11" r="12" fill="var(--mq-ink)" />
              )}
            </g>
          ))}
        </g>
      ))}

      <g className="mq-float">
        <g filter="url(#mq-shadow)">
          <rect x="262" y="196" width="150" height="104" rx="16" fill="var(--mq-surface)" />
        </g>
        <circle cx="304" cy="248" r="26" fill="none" stroke="var(--mq-track)" strokeWidth="7" />
        <circle className="mq-art-ring" cx="304" cy="248" r="26" fill="none" stroke="url(#mq-hero-ring)" strokeWidth="7" strokeLinecap="round" pathLength="100" transform="rotate(-90 304 248)" />
        <text x="304" y="253" textAnchor="middle" className="mq-art-ring-text">82%</text>
        <text x="342" y="240" className="mq-art-small">Score</text>
        <text x="342" y="262" className="mq-art-strong">82/100</text>
      </g>

      <g className="mq-float slow">
        <g filter="url(#mq-shadow)">
          <rect x="22" y="250" width="118" height="44" rx="22" fill="var(--mq-surface)" />
        </g>
        <circle cx="46" cy="272" r="11" fill="var(--mq-primary-soft)" />
        <path d="M46 266v6l4 2" stroke="var(--mq-primary)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="66" y="277" className="mq-art-strong">1:24:10</text>
      </g>

      <g className="mq-float fast">
        <circle cx="330" cy="70" r="20" fill="var(--mq-success)" />
        <path d="m321 70 6 6 12-12" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Circular percentage gauge that sweeps in on mount. */
export function ScoreRing({ percent, passed, size = 200, children }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(Math.max(0, Math.min(100, percent))));
    return () => cancelAnimationFrame(frame);
  }, [percent]);
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = size / 2;
  return (
    <div className="mq-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs>
          <linearGradient id="mq-ring-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={passed ? "var(--mq-success)" : "var(--mq-primary)"} />
            <stop offset="1" stopColor={passed ? "var(--mq-teal)" : "var(--mq-purple)"} />
          </linearGradient>
        </defs>
        <circle cx={c} cy={c} r={r} fill="none" stroke="var(--mq-track)" strokeWidth={stroke} />
        <circle
          className="mq-ring-value"
          cx={c}
          cy={c}
          r={r}
          fill="none"
          stroke="url(#mq-ring-g)"
          strokeWidth={stroke}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={100 - shown}
          transform={`rotate(-90 ${c} ${c})`}
        />
      </svg>
      <div className="mq-ring-center">{children}</div>
    </div>
  );
}

const CONFETTI_COLORS = ["var(--mq-primary)", "var(--mq-orange)", "var(--mq-success)", "var(--mq-purple)", "var(--mq-teal)"];

/** One short burst of confetti when a test is passed. Hidden for reduced motion. */
export function Confetti() {
  return (
    <div className="mq-confetti" aria-hidden="true">
      {Array.from({ length: 36 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            animationDelay: `${(i % 9) * 0.06}s`,
            animationDuration: `${1.4 + (i % 5) * 0.18}s`,
            "--drift": `${((i * 53) % 120) - 60}px`,
            "--spin": `${(i * 97) % 720}deg`,
          }}
        />
      ))}
    </div>
  );
}

const CHART_HEIGHT = 240;

/** Score trend (oldest → newest) with the pass mark as a dashed line. */
export function ScoreChart({ attempts }) {
  const [ref, width] = useElementWidth();
  const data = attempts
    .slice(0, 30)
    .reverse()
    .map((a) => ({ a, r: scoreAttempt(a) }));

  const pl = 44;
  const pr = 16;
  const pt = 16;
  const pb = 28;
  const iw = Math.max(0, width - pl - pr);
  const ih = CHART_HEIGHT - pt - pb;
  const x = (i) => pl + (data.length === 1 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = (v) => pt + ih * (1 - Math.max(0, Math.min(100, v)) / 100);
  const pass = data.at(-1)?.a.config.passPercent ?? 50;
  const line = data.map((d, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(d.r.percent).toFixed(1)}`).join(" ");
  const area = data.length > 1 ? `${line} L${x(data.length - 1)},${y(0)} L${x(0)},${y(0)} Z` : "";
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(1, Math.floor(iw / 36))));

  return (
    <div className="mq-chart" ref={ref}>
      {width > 0 && data.length > 0 && (
        <svg width={width} height={CHART_HEIGHT} role="img" aria-label={`Score trend across ${data.length} tests`}>
          <defs>
            <linearGradient id="mq-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--mq-primary)" stopOpacity="0.28" />
              <stop offset="1" stopColor="var(--mq-primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line x1={pl} x2={width - pr} y1={y(v)} y2={y(v)} className="mq-grid-line" />
              <text x={pl - 10} y={y(v) + 4} textAnchor="end" className="mq-axis">{v}%</text>
            </g>
          ))}
          <line x1={pl} x2={width - pr} y1={y(pass)} y2={y(pass)} className="mq-pass-line" />
          <text x={width - pr} y={y(pass) - 7} textAnchor="end" className="mq-pass-text">Pass {pass}%</text>
          {area && <path d={area} fill="url(#mq-area)" className="mq-chart-area" />}
          {data.length > 1 && <path d={line} className="mq-chart-line" pathLength={1} />}
          {data.map(({ a, r }, i) => (
            <g key={a.id}>
              <circle cx={x(i)} cy={y(r.percent)} r={5} className={`mq-chart-dot ${r.passed ? "pass" : "fail"}`} style={{ animationDelay: `${0.2 + i * 0.03}s` }}>
                <title>{`${a.config.name || "Untitled test"}: ${formatNumber(r.percent)}%`}</title>
              </circle>
              {i % labelEvery === 0 && (
                <text x={x(i)} y={CHART_HEIGHT - 8} textAnchor="middle" className="mq-axis">#{i + 1}</text>
              )}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}