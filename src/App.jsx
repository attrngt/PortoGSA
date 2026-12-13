import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import ProjectCategory from "./pages/ProjectCategory";

// Links like "/#projects" arrive here from other pages: scroll to that section.
const useScrollToHash = () => {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
    return () => clearTimeout(t);
  }, [hash, key]);
};

const Home = ({ ready }) => {
  useScrollToHash();
  return (
    <main>
      <Hero ready={ready} />
      <About />
      <Projects />
      <Experience />
    </main>
  );
};

const App = () => {
  const { pathname } = useLocation();
  // The greeting plays once per visit, and only when the visit starts on the home page.
  const [ready, setReady] = useState(() => pathname !== "/");

  return (
    <MotionConfig reducedMotion="user">
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home ready={ready} />} />
        <Route path="/projects/:id" element={<ProjectCategory />} />
        <Route path="*" element={<Home ready={ready} />} />
      </Routes>
      <Contact />
    </MotionConfig>
  );
};

export default App;
