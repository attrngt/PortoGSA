import { useState } from "react";
import { motion } from "framer-motion";
import DotField from "./DotField";

/*
  React Bits DotField, masked to the word "portfolio" (see DotField.jsx).
  Ink dots on paper; the lens under the cursor magnifies the dots and tints
  them with the accent, the one place the hero uses orange.
  Smaller dots on narrow screens keep the letters readable.
*/
const Hero = ({ ready }) => {
  const [narrow] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches);
  const fade = (delay) => ({
    initial: { opacity: 0, y: 14 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="home" className="relative md:min-h-[100svh] flex flex-col px-5 md:px-10 pt-32 md:pt-24 pb-24 md:pb-16">
      <h1 className="sr-only">Portfolio of Attar Safaningrat</h1>

      <div className="flex-1 flex items-center mb-14 md:mb-0">
        <div className="w-full aspect-[2.5/1] md:aspect-[3.2/1]">
          {/* Mounted after the preloader so its focus-pull intro is seen */}
          {ready && (
            <DotField
              word="portfolio"
              fontFamily='"Bricolage Grotesque Variable", sans-serif'
              fontWeight={800}
              lightMode
              gradientFrom="#141414"
              gradientTo="#141414"
              glowColor="#E8471C"
              baseOpacity={0.9}
              dotRadius={narrow ? 1.4 : 2.6}
              dotSpacing={narrow ? 1.4 : 2.6}
              cursorRadius={narrow ? 90 : 200}
              glowRadius={narrow ? 70 : 150}
              bulgeStrength={0.5}
            />
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12 items-end">
        <motion.p {...fade(0.9)} className="md:col-span-6 font-display text-2xl md:text-[2rem] leading-[1.15] font-medium tracking-tight">
          Attar Safaningrat. Junior Engineer at POLAR Lab UI and Media Production student at Universitas Indonesia.
        </motion.p>
        <motion.p {...fade(1.05)} className="md:col-span-3 md:col-start-8 text-sm text-mute">
          <span className="hidden md:inline">Move your cursor over the dots. Press and hold to look closer.</span>
          <span className="md:hidden">Touch the dots to look closer.</span>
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
