import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

const App = () => {
  const [ready, setReady] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader onDone={() => setReady(true)} />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <About />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </MotionConfig>
  );
};

export default App;
