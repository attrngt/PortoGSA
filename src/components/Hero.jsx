import { motion } from "framer-motion";
import Dotmark from "../framer/dotmark";

// Framer's Dotmark draws the word as a dot field that moves aside under the pointer.
const dotmarkProps = {
  word: "portfolio",
  fonts: { font: { fontFamily: "Bricolage Grotesque Variable", fontWeight: 800 } },
  colors: { dots: "#141414" },
};

const Hero = ({ ready }) => {
  const fade = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="relative md:min-h-[100svh] flex flex-col px-5 md:px-10 pt-32 md:pt-24 pb-24 md:pb-16">
      <h1 className="sr-only">Portfolio of Attar Safaningrat</h1>

      <div className="flex-1 flex items-center mb-14 md:mb-0">
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-full aspect-[2.5/1] md:aspect-[3.2/1]"
        >
          <Dotmark {...dotmarkProps} style={{ width: "100%", height: "100%" }} />
        </motion.div>
      </div>

      <div className="grid gap-6 md:grid-cols-12 items-end">
        <motion.p {...fade(0.9)} className="md:col-span-6 font-display text-2xl md:text-[2rem] leading-[1.15] font-medium tracking-tight">
          Attar Safaningrat. Junior Engineer at POLAR Lab UI and Media Production student at Universitas Indonesia.
        </motion.p>
        <motion.p {...fade(1.05)} className="md:col-span-3 md:col-start-8 text-sm text-mute">
          <span className="hidden md:inline">Move your cursor through the dots.</span>
          <span className="md:hidden">Tap the dots to stir them.</span>
        </motion.p>
        <motion.a
          {...fade(1.15)}
          href="#about"
          className="md:col-span-2 md:col-start-11 md:justify-self-end text-sm font-semibold underline underline-offset-4 decoration-1 hover:decoration-2 w-fit"
        >
          Scroll to about
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
