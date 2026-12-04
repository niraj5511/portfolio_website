import { Component } from "react";

// Catches errors from a lazy-loaded page (e.g. /mcq-practice) so a failure
// shows a message instead of blanking the whole site.
//
// It also handles the common case after a new deploy: a visitor's cached
// index.html asks for an old JavaScript chunk that no longer exists. That
// error is fixed by one reload, so it reloads automatically, at most once
// every 10 seconds (so a page that is really broken can't loop forever).
const RELOAD_KEY = "route-chunk-reloaded-at";

function isChunkLoadError(error) {
  const msg = String(error?.message || error);
  return /dynamically imported module|Importing a module script failed|Failed to fetch|Loading chunk/i.test(msg);
}

class RouteErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("Page failed to load:", error, info?.componentStack);
    const lastReload = Number(sessionStorage.getItem(RELOAD_KEY) || 0);
    if (isChunkLoadError(error) && Date.now() - lastReload > 10000) {
      sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
      window.location.reload();
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <section style={{ paddingTop: "12rem", textAlign: "center", background: "var(--bg)" }}>
        <h2 className="heading">
          Page <span>unavailable</span>
        </h2>
        <p style={{ fontSize: "1.7rem", color: "var(--text-muted)", maxWidth: "60rem", margin: "1rem auto 2rem" }}>
          This page couldn’t load. Reloading usually fixes it.
        </p>
        <p style={{ fontSize: "1.4rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", wordBreak: "break-word", maxWidth: "70rem", margin: "0 auto 2.5rem" }}>
          {String(error?.message || error)}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            fontSize: "1.6rem",
            padding: "1.2rem 2.8rem",
            borderRadius: "0.8rem",
            background: "var(--btn-primary-bg)",
            color: "var(--btn-primary-text)",
            cursor: "pointer",
          }}
        >
          Reload page
        </button>
      </section>
    );
  }
}

export default RouteErrorBoundary;