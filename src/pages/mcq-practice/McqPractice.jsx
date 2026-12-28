// MCQ Practice: a digital OMR answer sheet for timed MCQ exam practice.
// Route: /mcq-practice (see App.jsx). Uses the portfolio's Navbar, Footer and
// theme; everything else lives in this folder.
import { useEffect, useState } from "react";
import { AppProvider, useApp } from "./AppState.jsx";
import {
  ConfirmProvider,
  ShortcutsDialog,
  ToastProvider,
} from "./components/feedback.jsx";
import { ErrorBoundary, Icon } from "./components/ui.jsx";
import HistoryScreen from "./screens/HistoryScreen.jsx";
import HomeScreen from "./screens/HomeScreen.jsx";
import KeyScreen from "./screens/KeyScreen.jsx";
import SetsScreen from "./screens/SetsScreen.jsx";
import ResultScreen from "./screens/ResultScreen.jsx";
import SetupScreen from "./screens/SetupScreen.jsx";
import SheetScreen from "./screens/SheetScreen.jsx";
import SyllabusScreen from "./screens/SyllabusScreen.jsx";
import "./McqPractice.css";
import usePageMeta from "../../utils/usePageMeta.js";

const TABS = [
  { screen: "home", label: "Overview", short: "Home", icon: "home" },
  { screen: "sets", label: "Question sets", short: "Sets", icon: "layers" },
  { screen: "syllabus", label: "Syllabus", icon: "file" },
  { screen: "setup", label: "New test", short: "Test", icon: "plus" },
  { screen: "history", label: "History", icon: "chart" },
];

const McqPractice = () => {
  usePageMeta(
    "NEC License Exam MCQ Practice & Online OMR Sheet | Niraj Bhusal",
    "Practise NEC licence and Lok Sewa MCQ exams on a digital OMR sheet: timer, negative marking, instant scoring and progress history.",
  );
  return (
    <section className="mq-app" id="mcq-practice">
      <ErrorBoundary>
        <ToastProvider>
          <ConfirmProvider>
            <AppProvider>
              <Layout />
            </AppProvider>
          </ConfirmProvider>
        </ToastProvider>
      </ErrorBoundary>
    </section>
  );
};

function Layout() {
  const app = useApp();
  const [showKeys, setShowKeys] = useState(false);
  const inTest = app.screen === "sheet" && app.sheet;
  const activeTab = ["home", "history", "sets", "syllabus"].includes(app.screen)
    ? app.screen
    : "setup";

  // Each screen starts at the top of the page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [app.screen]);

  let content;
  if (inTest) content = <SheetScreen sheet={app.sheet} />;
  else if (app.screen === "key" && app.current)
    content = <KeyScreen key={app.current.id} attempt={app.current} />;
  else if (app.screen === "result" && app.current)
    content = <ResultScreen key={app.current.id} attempt={app.current} />;
  else if (app.screen === "history") content = <HistoryScreen />;
  else if (app.screen === "sets") content = <SetsScreen />;
  else if (app.screen === "syllabus") content = <SyllabusScreen />;
  else if (app.screen === "setup" || app.screen === "sheet")
    content = <SetupScreen />;
  else content = <HomeScreen />;

  return (
    <>
      {!inTest && (
        <div className="mq-top">
          <h2 className="heading">
            <i className="fas fa-clipboard-check"></i> MCQ <span>Practice</span>
          </h2>
          <p className="mq-subtitle">
            Digital OMR answer sheet, question sets and syllabus for licence exam
            practice
          </p>

          <div className="mq-tabbar">
            <div
              className="mq-nav"
              role="tablist"
              aria-label="MCQ Practice sections"
            >
              {TABS.map((t) => (
                <button
                  key={t.screen}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.screen}
                  className={`mq-nav-link${activeTab === t.screen ? " active" : ""}`}
                  onClick={() => app.navigate(t.screen)}
                >
                  <Icon name={t.icon} size={18} />
                  {t.short ? (
                    <>
                      <span className="mq-nav-full">{t.label}</span>
                      <span className="mq-nav-short">{t.short}</span>
                    </>
                  ) : (
                    <span>{t.label}</span>
                  )}
                  {t.screen === "setup" && app.sheet && (
                    <i className="mq-nav-dot" title="Test in progress" />
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="mq-icon-btn bordered"
              aria-label="Keyboard shortcuts"
              title="Keyboard shortcuts"
              onClick={() => setShowKeys(true)}
            >
              <Icon name="keyboard" />
            </button>
          </div>
        </div>
      )}

      <div key={app.screen} className="mq-screen">
        {content}
      </div>

      <p className="mq-footnote">
        <Icon name="info" size={16} /> Your answers and history are stored only
        in this browser.
      </p>

      <ShortcutsDialog open={showKeys} onClose={() => setShowKeys(false)} />
    </>
  );
}

export default McqPractice;