// Toasts, the promise-based confirm dialog, and the keyboard-shortcuts dialog.
//   const toast = useToast();      toast("Saved", "success");
//   const confirm = useConfirm();  if (await confirm({ title: "Delete?", tone: "danger" })) { ... }
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "./ui.jsx";

/* ---------- toast ---------- */

const ToastContext = createContext(() => {});
const TOAST_ICONS = { info: "info", success: "check", error: "alert" };

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(0);

  /** tone: 'info' | 'success' | 'error' */
  const show = useCallback((message, tone = "info") => {
    setToast({ message, tone, id: Date.now() });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="mq-toast-region" role="status" aria-live="polite">
        {toast && (
          <div key={toast.id} className={`mq-toast mq-toast-${toast.tone}`}>
            <Icon name={TOAST_ICONS[toast.tone]} size={18} />
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(ToastContext);

/* ---------- confirm dialog ---------- */

const ConfirmContext = createContext(async () => false);

export function ConfirmProvider({ children }) {
  const [request, setRequest] = useState(null);
  const ref = useRef(null);

  /** options: { title, body?, confirmLabel?, cancelLabel?, tone?: 'primary' | 'danger' } */
  const confirm = useCallback((options) => new Promise((resolve) => setRequest({ ...options, resolve })), []);

  useEffect(() => {
    const d = ref.current;
    if (request && d && !d.open) d.showModal();
  }, [request]);

  const finish = (ok) => {
    request?.resolve(ok);
    ref.current?.close();
    setRequest(null);
  };

  const danger = request?.tone === "danger";

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}
      <dialog
        ref={ref}
        className="mq-dialog"
        aria-labelledby="mq-confirm-title"
        onCancel={(e) => {
          e.preventDefault();
          finish(false);
        }}
      >
        {request && (
          <div className="mq-dialog-body">
            <span className={`mq-dialog-icon${danger ? " danger" : ""}`}>
              <Icon name={danger ? "alert" : "help"} size={22} />
            </span>
            <div>
              <h3 id="mq-confirm-title">{request.title}</h3>
              {request.body && <p>{request.body}</p>}
            </div>
            <div className="mq-dialog-actions">
              <button type="button" className="mq-btn mq-btn-secondary" onClick={() => finish(false)}>
                {request.cancelLabel ?? "Cancel"}
              </button>
              <button type="button" className={`mq-btn ${danger ? "mq-btn-danger" : "mq-btn-primary"}`} onClick={() => finish(true)} autoFocus>
                {request.confirmLabel ?? "Confirm"}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </ConfirmContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useConfirm = () => useContext(ConfirmContext);

/* ---------- keyboard shortcuts ---------- */

const SHORTCUTS = [
  [["A", "B", "C", "D", "E"], "Fill that option and move to the next question"],
  [["1", "2", "3", "4", "5"], "Same as A–E"],
  [["↑", "↓"], "Move between questions (also K / J)"],
  [["Backspace"], "Clear the current question"],
  [["F"], "Mark / unmark the current answer as a guess"],
  [["*"], "On the key screen: mark as a bonus question"],
];

export function ShortcutsDialog({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className="mq-dialog wide" aria-labelledby="mq-keys-title" onClose={onClose}>
      <div className="mq-dialog-head">
        <span className="mq-dialog-icon">
          <Icon name="keyboard" size={22} />
        </span>
        <h3 id="mq-keys-title">Keyboard shortcuts</h3>
        <button type="button" className="mq-icon-btn" aria-label="Close" onClick={onClose}>
          <Icon name="x" />
        </button>
      </div>
      <p className="mq-muted">Work through a sheet without touching the mouse. Shortcuts pause while you type in a text box.</p>
      <dl className="mq-shortcuts">
        {SHORTCUTS.map(([keys, label]) => (
          <div key={label}>
            <dt>
              {keys.map((k) => (
                <kbd key={k}>{k}</kbd>
              ))}
            </dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}