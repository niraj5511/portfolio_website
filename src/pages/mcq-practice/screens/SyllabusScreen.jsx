// The NEC Computer Engineering syllabus: read it here, or open/download the PDF.
import { useApp } from "../AppState.jsx";
import { Icon, PageHeader } from "../components/ui.jsx";
import { OWN_SETS } from "../question-sets/index.js";
import { SYLLABUS, SYLLABUS_PDF } from "../syllabus/nec-computer.js";

export default function SyllabusScreen() {
  const app = useApp();
  return (
    <div className="mq-stack-lg">
      <PageHeader
        title="Computer Engineering syllabus"
        subtitle="Nepal Engineering Council (NEC) Registration Examination, ACtE. 10 chapters, 60 topics."
        actions={
          <>
            <a className="mq-btn mq-btn-secondary" href={SYLLABUS_PDF} target="_blank" rel="noreferrer">
              <Icon name="file" size={16} /> Open PDF
            </a>
            <a className="mq-btn mq-btn-primary" href={SYLLABUS_PDF} download="NEC-Computer-Engineering-Syllabus.pdf">
              <Icon name="download" size={16} /> Download PDF
            </a>
          </>
        }
      />

      <p className="mq-muted">
        Chapters 1–2 cover the fundamentals, chapters 3–9 cover computer engineering in practice, and chapter 10 covers project planning, design and implementation.
      </p>

      <div className="mq-stack-md">
        {SYLLABUS.map((c) => (
          <details key={c.chapter} className="mq-card mq-syl-chapter" open={c.chapter === 1}>
            <summary>
              <span className="mq-syl-no">{c.chapter}</span>
              <span className="mq-syl-name">
                {c.title}
                <small>
                  {c.code} · {c.topics.length} topics
                </small>
              </span>
              <Icon name="chevron" size={18} />
            </summary>
            <div className="mq-syl-topics">
              {c.topics.map((t) => (
                <div key={t.no}>
                  <h5>
                    {t.no} {t.title}
                  </h5>
                  <p>{t.text}</p>
                </div>
              ))}
              {OWN_SETS.some((s) => s.chapter === c.chapter) && (
                <button type="button" className="mq-btn mq-btn-secondary mq-btn-sm mq-syl-practice" onClick={() => app.navigate("sets")}>
                  <Icon name="play" size={16} /> Practise this chapter
                </button>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}   