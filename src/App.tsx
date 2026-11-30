import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CustomCursor } from "./components/CustomCursor";
import { ScrollProgress } from "./components/ScrollProgress";
import { Loader } from "./components/Loader";
import { PageTransition } from "./components/PageTransition";
import { ModeSwitchProvider } from "./lib/ModeSwitchContext";
import { Home } from "./pages/Home";
import { CaseStudy } from "./pages/CaseStudy";
import { Lab } from "./pages/Lab";
import { Research } from "./pages/Research";

export default function App() {
  const location = useLocation();

  return (
    <ModeSwitchProvider>
      <a
        href="#main"
        className="fixed left-3 top-3 z-[100] -translate-y-24 rounded-full bg-bone px-4 py-2 text-xs font-medium uppercase tracking-wide text-graphite transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Loader />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/work/:slug"
              element={
                <PageTransition>
                  <CaseStudy />
                </PageTransition>
              }
            />
            <Route
              path="/lab"
              element={
                <PageTransition>
                  <Lab />
                </PageTransition>
              }
            />
            <Route
              path="/research"
              element={
                <PageTransition>
                  <Research />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </ModeSwitchProvider>
  );
}
