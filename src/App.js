import React, { useRef, useState, useEffect, Suspense, lazy } from "react";
import { createGlobalStyle } from "styled-components";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ScholarshipList from "./components/ScholarshipList";
import ProgramList from "./components/ProgramList";
import Shortcut from "./components/Shortcut";
import Contact from "./components/Contact";
import Wishes from "./components/Wishes";
import Stats from "./components/Stats"; 
import Events from "./components/Events";
import "./App.css";

// Standalone pages are loaded on demand so the homepage downloads less JavaScript
const ProgramDetails = lazy(() => import("./components/ProgramDetails"));
const ScholarshipDetails = lazy(() => import("./components/ScholarshipDetails"));
const Preparation = lazy(() => import("./components/Preparation"));
const About = lazy(() => import("./components/About"));
const ScholarsStory = lazy(() => import("./components/ScholarsStory"));
const EssayDetail = lazy(() => import("./components/EssayDetail"));
const Koh_hui_xin_resource_pack = lazy(() => import("./components/Koh_hui_xin_resource_pack"));
const AlumniGallery = lazy(() => import("./components/AlumniGallery"));

const GlobalStyle = createGlobalStyle`
  body { margin: 0; font-family: var(--font-sans); }
  * { box-sizing: border-box; }
`;

function TransitionEffect({ onComplete }) {
    useEffect(() => { onComplete(); }, [onComplete]);
    return null;
}

const App = () => {
  const location = useLocation();
  const homeRef = useRef(null);
  const scholarshipListRef = useRef(null);
  const programListRef = useRef(null);
  const contactRef = useRef(null);
  const wishesRef = useRef(null);
  const eventsRef = useRef(null);
  const [showTransition, setShowTransition] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(null);

  useEffect(() => {
    if (location.state?.scrollTo) {
      let targetRef;
      switch (location.state.scrollTo) {
        case 'scholarshipList': targetRef = scholarshipListRef; break;
        case 'programList': targetRef = programListRef; break;
        default: targetRef = null;
      }
      if (targetRef?.current) {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState({}, document.title)
      }
    }
  }, [location.state]);

  const handleTransitionComplete = () => setShowTransition(false);

  const scrollToSection = (ref) => {
    if (ref?.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToBottom = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });

  return (
    <>
      <GlobalStyle />
      {showTransition && <TransitionEffect onComplete={handleTransitionComplete} />}
      <Header
        onHomeClick={scrollToTop}
        onScholarshipListClick={() => scrollToSection(scholarshipListRef)}
        onProgramListClick={() => scrollToSection(programListRef)}
        onContactClick={scrollToBottom}
        onWishesClick={() => scrollToSection(wishesRef)}
        onEventsClick={() => scrollToSection(eventsRef)}
      />
      <main style={{ minHeight: 'calc(100vh - 160px)' }}>
        <Suspense fallback={null}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section ref={homeRef}><Home /></section>
                <section ref={scholarshipListRef}><ScholarshipList /></section>
                <section ref={programListRef}><ProgramList /></section>
                <section><Shortcut /></section>
                <section ref={wishesRef}><Wishes /></section>
                
                {/* Correctly placed Stats component */}
                <section><Stats /></section> 
                
                <section ref={eventsRef}><Events /></section>
                <section ref={contactRef}><Contact /></section>
              </>
            }
          />
          
          {/* --- Other Standalone Routes --- */}
          <Route path="/preparation" element={<Preparation />} />
          <Route path="/about" element={<About />} />
          <Route path="/essay/:id" element={<EssayDetail />} />
          <Route path="/preparation/koh_hui_xin_resource_pack" element={<Koh_hui_xin_resource_pack />} />
          <Route path="/scholarship-detail/:id" element={<ScholarshipDetails />} />
          <Route path="/scholarship-detail/:id/scholarstories/:scholarSlug" element={<ScholarsStory />} />
          <Route path="/program-detail/:programName" element={<ProgramDetails />} />
          <Route path="/alumni" element={<AlumniGallery />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default App;