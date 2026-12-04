import { useEffect, useRef, useState } from "react";

/**
 * Current time, refreshed every `intervalMs` while `enabled`. Drives the exam clock.
 * Starts at 0; sheetElapsed() clamps, so the first tick simply catches up.
 */
export function useNow(intervalMs, enabled) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs, enabled]);
  return now;
}

/** Animates a number from 0 to `target` (ease-out); instant for reduced motion. */
export function useCountUp(target, durationMs = 900) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;
    const tick = (now) => {
      const t = reduce ? 1 : Math.min(1, Math.max(0, now - start) / durationMs);
      setValue(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);
  return value;
}

/** Width of an element, updated on resize. Used to draw the chart at real pixel size. */
export function useElementWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}

/**
 * Keyboard entry for the answer sheet and the key screen:
 * A–E or 1–5 fill the current row and move on, ↑/↓ (or k/j) move, Backspace clears.
 * `extra` adds single-key shortcuts, e.g. { f: toggleGuess }.
 */
export function useAnswerKeys(options) {
  const ref = useRef(options);
  useEffect(() => {
    ref.current = options;
  });

  const { enabled } = options;
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e) => {
      const o = ref.current;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target?.closest?.("input, textarea, select") || document.querySelector("dialog[open]")) return;

      const move = (delta) => o.setCurrent(Math.max(0, Math.min(o.total - 1, o.current + delta)));
      const upper = e.key.toUpperCase();
      let letter;
      if (o.letters.includes(upper)) letter = upper;
      else if (/^[1-5]$/.test(e.key)) letter = o.letters[Number(e.key) - 1];

      if (letter) {
        e.preventDefault();
        o.onLetter(o.current, letter);
        move(1);
      } else if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        move(1);
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        move(-1);
      } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
        e.preventDefault();
        o.onClear(o.current);
      } else if (o.extra?.[e.key]) {
        e.preventDefault();
        o.extra[e.key](o.current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}

/**
 * Keeps the highlighted row on screen as the keyboard moves it.
 * Skips the first render (so a screen opens at the top), and scrolls instantly
 * because the portfolio sets `scroll-behavior: smooth` on <html>.
 */
export function useScrollToRow(index) {
  const previous = useRef(index);
  useEffect(() => {
    if (previous.current === index) return;
    previous.current = index;
    document.getElementById(`mq-q-${index}`)?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [index]);
}