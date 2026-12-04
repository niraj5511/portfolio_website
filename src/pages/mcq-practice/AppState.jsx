// Central state for the MCQ Practice page. Screens read state and call actions
// through useApp(); only this file talks to storage.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { PRESETS, configFromPreset, hasKey, newId, sheetElapsed } from "./lib/exam.js";
import * as storage from "./lib/storage.js";

const AppContext = createContext(null);

const defaultSetup = () => ({ presetId: PRESETS[0].id, config: configFromPreset(PRESETS[0]) });
const paused = (s) => (s.runningSince ? { ...s, elapsedMs: sheetElapsed(s, Date.now()), runningSince: null } : s);
const newestFirst = (list) => [...list].sort((x, y) => y.finishedAt - x.finishedAt);

/*
  Screens: 'home' | 'setup' | 'sheet' | 'key' | 'result' | 'history'

  sheet   = the test being taken: { id, config, answers, guesses, elapsedMs, runningSince }
  attempt = a submitted test:     { id, config, answers, guesses, key, timeMs, finishedAt }
  current = the attempt being keyed or reviewed
*/
export function AppProvider({ children }) {
  const [screen, setScreen] = useState("home");
  const [setup, setSetup] = useState(() => storage.loadSetup() ?? defaultSetup());
  const [sheet, setSheet] = useState(storage.loadSheet);
  const [attempts, setAttempts] = useState([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  const [current, setCurrent] = useState(null);
  const [storageError, setStorageError] = useState(null);

  // ---- persistence ----
  useEffect(() => {
    storage
      .listAttempts()
      .then(setAttempts, () => setStorageError("Your history couldn’t be loaded in this browser."))
      .finally(() => setHistoryLoaded(true));
  }, []);

  useEffect(() => {
    storage.saveSetup(setup);
  }, [setup]);

  useEffect(() => {
    storage.saveSheet(sheet);
  }, [sheet]);

  // While the clock runs, snapshot it every 5 s so closing the tab loses little time.
  const sheetRef = useRef(sheet);
  useEffect(() => {
    sheetRef.current = sheet;
  }, [sheet]);
  const running = !!sheet?.runningSince;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => storage.saveSheet(sheetRef.current), 5000);
    return () => clearInterval(t);
  }, [running]);

  const persist = useCallback(async (attempt) => {
    setAttempts((list) => newestFirst([attempt, ...list.filter((x) => x.id !== attempt.id)]));
    try {
      await storage.saveAttempt(attempt);
    } catch {
      setStorageError("Couldn’t save to this browser’s storage. Export a backup to be safe.");
    }
  }, []);

  /** Moves between screens; pauses a running test and saves an unsaved key on the way out. */
  const navigate = useCallback(
    (next) => {
      if (screen === "sheet" && next !== "sheet") setSheet((s) => s && paused(s));
      if (screen === "key" && next !== "key" && current) persist(current);
      setScreen(next);
    },
    [screen, current, persist],
  );

  // ---- taking a test ----
  const startTest = useCallback((config) => {
    setSheet({ id: newId(), config: structuredClone(config), answers: {}, guesses: {}, elapsedMs: 0, runningSince: Date.now() });
    setScreen("sheet");
  }, []);

  const resumeTest = useCallback(() => {
    setSheet((s) => s && { ...s, runningSince: s.runningSince ?? Date.now() });
    setScreen("sheet");
  }, []);

  const togglePause = useCallback(() => {
    setSheet((s) => s && (s.runningSince ? paused(s) : { ...s, runningSince: Date.now() }));
  }, []);

  const discardTest = useCallback(() => setSheet(null), []);

  // Answers can't change while paused (runningSince === null).
  const setAnswer = useCallback((index, letter) => {
    setSheet((s) => {
      if (!s?.runningSince) return s;
      const answers = { ...s.answers };
      if (letter) answers[index] = letter;
      else delete answers[index];
      return { ...s, answers };
    });
  }, []);

  const toggleAnswer = useCallback((index, letter) => {
    setSheet((s) => {
      if (!s?.runningSince) return s;
      const answers = { ...s.answers };
      if (answers[index] === letter) delete answers[index];
      else answers[index] = letter;
      return { ...s, answers };
    });
  }, []);

  const toggleGuess = useCallback((index) => {
    setSheet((s) => {
      if (!s?.runningSince) return s;
      const guesses = { ...s.guesses };
      if (guesses[index]) delete guesses[index];
      else guesses[index] = true;
      return { ...s, guesses };
    });
  }, []);

  const submitTest = useCallback(async () => {
    if (!sheet) return;
    const attempt = {
      id: sheet.id,
      config: sheet.config,
      answers: sheet.answers,
      guesses: sheet.guesses,
      key: null,
      timeMs: sheetElapsed(sheet, Date.now()),
      finishedAt: Date.now(),
    };
    setSheet(null);
    setCurrent(attempt);
    setScreen("key");
    await persist(attempt);
  }, [sheet, persist]);

  // ---- answer key ----
  const setKeyValue = useCallback((index, value) => {
    setCurrent((a) => {
      if (!a) return a;
      const key = { ...(a.key ?? {}) };
      if (value) key[index] = value;
      else delete key[index];
      return { ...a, key };
    });
  }, []);

  const toggleKeyValue = useCallback((index, value) => {
    setCurrent((a) => {
      if (!a) return a;
      const key = { ...(a.key ?? {}) };
      if (key[index] === value) delete key[index];
      else key[index] = value;
      return { ...a, key };
    });
  }, []);

  const replaceKey = useCallback((key) => setCurrent((a) => a && { ...a, key }), []);

  const saveForLater = useCallback(async () => {
    if (current) await persist(current);
    setScreen("history");
  }, [current, persist]);

  const checkScore = useCallback(async () => {
    if (!current) return;
    await persist(current);
    setScreen("result");
  }, [current, persist]);

  // ---- history ----
  const openAttempt = useCallback(
    (id) => {
      const a = attempts.find((x) => x.id === id);
      if (!a) return;
      setCurrent(structuredClone(a));
      setScreen(hasKey(a) ? "result" : "key");
    },
    [attempts],
  );

  const removeAttempt = useCallback(async (id) => {
    setAttempts((list) => list.filter((x) => x.id !== id));
    try {
      await storage.deleteAttempt(id);
    } catch {
      setStorageError("Couldn’t delete from this browser’s storage.");
    }
  }, []);

  const importAttempts = useCallback(
    async (list) => {
      const known = new Set(attempts.map((a) => a.id));
      const fresh = list.filter((a) => !known.has(a.id));
      await storage.saveMany(fresh);
      setAttempts((prev) => newestFirst([...prev, ...fresh]));
      return fresh.length;
    },
    [attempts],
  );

  const value = {
    screen,
    setup,
    sheet,
    attempts,
    current,
    historyLoaded,
    storageError,
    navigate,
    updateSetup: setSetup,
    startTest,
    resumeTest,
    togglePause,
    discardTest,
    setAnswer,
    toggleAnswer,
    toggleGuess,
    submitTest,
    setKeyValue,
    toggleKeyValue,
    replaceKey,
    saveForLater,
    checkScore,
    openAttempt,
    removeAttempt,
    importAttempts,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}