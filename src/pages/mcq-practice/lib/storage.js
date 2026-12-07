// Everything that touches browser storage or files.
// - IndexedDB: finished tests (history), because it holds far more than localStorage.
// - localStorage: the setup form and the test in progress (small, written often).
import { formatNumber, hasKey, sheetElapsed } from "./exam.js";
import { scoreAttempt } from "./scoring.js";

const PREFIX = "mcq-practice";
const STORE = "attempts";

/* ---------- IndexedDB (history) ---------- */

let dbPromise = null;

function openDb() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(PREFIX, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function withStore(mode, run) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = run(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = () => reject(tx.error ?? req.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function listAttempts() {
  const all = await withStore("readonly", (s) => s.getAll());
  return all.sort((a, b) => b.finishedAt - a.finishedAt);
}

export async function saveAttempt(attempt) {
  await withStore("readwrite", (s) => s.put(attempt));
}

export async function deleteAttempt(id) {
  await withStore("readwrite", (s) => s.delete(id));
}

export async function saveMany(attempts) {
  for (const a of attempts) await saveAttempt(a);
}

/* ---------- localStorage (setup + test in progress) ---------- */

function read(key) {
  try {
    const raw = localStorage.getItem(`${PREFIX}.${key}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    if (value === null) localStorage.removeItem(`${PREFIX}.${key}`);
    else localStorage.setItem(`${PREFIX}.${key}`, JSON.stringify(value));
  } catch {
    // storage full or blocked: the app keeps working in memory
  }
}

export const loadSetup = () => read("setup");
export const saveSetup = (setup) => write("setup", setup);

/** A restored sheet always comes back paused, so time away from the page isn't counted. */
export const loadSheet = () => read("sheet");
export const saveSheet = (sheet) =>
  write("sheet", sheet && { ...sheet, elapsedMs: sheetElapsed(sheet, Date.now()), runningSince: null });

/** Question sets: the run in progress (one at a time) and best/last score per set. */
export const loadSetRun = () => read("setRun");
export const saveSetRun = (run) => write("setRun", run);
export const loadSetScores = () => read("setScores") ?? {};
export const saveSetScores = (scores) => write("setScores", scores);

/* ---------- export, backup, restore ---------- */

export function attemptsToCsv(attempts) {
  const rows = [["Date", "Test", "Score", "Out of", "Percent", "Correct", "Wrong", "Blank", "Minutes"]];
  for (const a of attempts) {
    const keyed = hasKey(a);
    const r = scoreAttempt(a);
    rows.push([
      new Date(a.finishedAt).toLocaleString(),
      a.config.name || "Untitled test",
      keyed ? formatNumber(r.total) : "",
      keyed ? formatNumber(r.max) : "",
      keyed ? formatNumber(r.percent) : "",
      keyed ? r.right : "",
      keyed ? r.wrong : "",
      keyed ? r.skipped : "",
      Math.round(a.timeMs / 60000),
    ]);
  }
  const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
  return rows.map((row) => row.map(cell).join(",")).join("\n");
}

export function makeBackup(attempts) {
  return JSON.stringify({ app: "mcq-practice", version: 1, exportedAt: new Date().toISOString(), attempts }, null, 2);
}

/** Throws with a readable message when the file isn't a backup from this app. */
export function readBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("That file isn’t valid JSON.");
  }
  if (data?.app !== "mcq-practice" || !Array.isArray(data.attempts)) {
    throw new Error("That file isn’t a backup from MCQ Practice.");
  }
  return data.attempts.filter(
    (a) => a && typeof a.id === "string" && typeof a.finishedAt === "number" && Array.isArray(a.config?.sections) && a.answers,
  );
}

/** Saves text as a file through a temporary link. */
export function downloadText(filename, text, type = "text/plain") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}