import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollTop from "./components/ScrollTop.jsx";
import ScrollManager from "./components/ScrollManager.jsx";
import Home from "./pages/Home.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import CgpaCalculator from "./pages/CgpaCalculator.jsx";
import RouteErrorBoundary from "./components/RouteErrorBoundary.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";

// Loaded only when someone opens /mcq-practice, so the home page stays light.
const McqPractice = lazy(() => import("./pages/mcq-practice/McqPractice.jsx"));

function App() {
  // tell the preloader in index.html that React has rendered, so it can
  // advance its progress bar (see the inline controller there)
  useEffect(() => {
    window.__preloader?.appReady();
  }, []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollManager />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/cgpacalculator" element={<CgpaCalculator />} />
          <Route
            path="/mcq-practice"
            element={
              <RouteErrorBoundary>
                <Suspense fallback={<section aria-busy="true" />}>
                  <McqPractice />
                </Suspense>
              </RouteErrorBoundary>
            }
          />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <ScrollTop />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
