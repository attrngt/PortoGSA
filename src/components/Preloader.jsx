import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Ten greetings, ending on Indonesian. The first one holds longer so the eye can land.
const WORDS = [
  { text: "Hello", lang: "en" },
  { text: "Bonjour", lang: "fr" },
  { text: "Hola", lang: "es" },
  { text: "Ciao", lang: "it" },
  { text: "Hallo", lang: "de" },
  { text: "Olá", lang: "pt" },
  { text: "こんにちは", lang: "ja" },
  { text: "안녕하세요", lang: "ko" },
  { text: "Merhaba", lang: "tr" },
  { text: "Halo", lang: "id" },
];

const FIRST_HOLD = 650;
const STEP = 170;
const LAST_HOLD = 450;

const Preloader = ({ onDone }) => {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  // Lock scrolling while the greeting plays.
  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (leaving) return;
    if (reduce) {
      const t = setTimeout(() => setLeaving(true), 500);
      return () => clearTimeout(t);
    }
    const isLast = index === WORDS.length - 1;
    const delay = index === 0 ? FIRST_HOLD : isLast ? LAST_HOLD : STEP;
    const t = setTimeout(() => {
      if (isLast) setLeaving(true);
      else setIndex((i) => i + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [index, leaving, reduce]);

  // Click, tap or Escape skips straight to the site.
  useEffect(() => {
    const skip = (e) => {
      if (e.type === "keydown" && e.key !== "Escape") return;
      setLeaving(true);
    };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, []);

  const finish = () => {
    document.documentElement.style.overflow = "";
    setGone(true);
    onDone?.();
  };

  if (gone) return null;
  const word = WORDS[index];

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink text-paper flex items-center justify-center cursor-pointer select-none"
      initial={{ y: 0 }}
      animate={leaving ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.8, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && finish()}
      onClick={() => setLeaving(true)}
      role="status"
      aria-label="Loading portfolio"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.p
          key={word.text}
          lang={word.lang}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: index === 0 ? 0.4 : 0.12 }}
          className="font-display font-semibold text-5xl md:text-7xl tracking-tight"
        >
          {word.text}
        </motion.p>
      </AnimatePresence>

      {/* Curved bottom edge that trails the curtain as it lifts */}
      <svg
        className="absolute top-full left-0 w-full h-[10vh] text-ink"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H100 V0 Q50 10 0 0 Z" fill="currentColor" />
      </svg>

      <p className="absolute bottom-6 inset-x-0 text-center text-xs text-mute-dark">
        Tap or press Esc to skip
      </p>
    </motion.div>
  );
};

export default Preloader;
