import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import GlassFolder from "../framer/glassfolder";
import { projects } from "../data";

/*
  Each project is a Framer GlassFolder in "peek" mode: on hover the screenshot
  rises out of the folder, and a click opens the project in a new tab.
  The glass is turned off on purpose so seven folders read as paper folders,
  not as seven frosted panels (anti-slop R-10, agreed with Attar): blur is 0
  and the front pocket gets a solid colour through the .glass-folder rule in
  index.css. `back` tints the folder's back panel through the component's own
  Tint property; `front` is the pocket.
  Three colours: the accent for the first (featured) folder, then paper and
  charcoal alternating, matching the page's light and dark sheets.
*/
const tints = {
  accent: { theme: "light", back: "#C93A14", front: "#E8471C", colors: { text: "#141414", muted: "#141414", button: "#141414", icon: "#F1EFE9" } },
  paper: { theme: "light", back: "#D3CFC3", front: "#E6E3DA", colors: { text: "#141414", muted: "#5C5A54", button: "#141414", icon: "#F1EFE9" } },
  char: { theme: "dark", back: "#2A2A28", front: "#353533", colors: { text: "#F1EFE9", muted: "#B5B3AC", button: "#F1EFE9", icon: "#141414" } },
};
const tintFor = (i) => (i === 0 ? tints.accent : i % 2 ? tints.paper : tints.char);

// Touch screens have no hover, so there a tap opens the peek instead of leaving
// the page, and the project title below the folder is the link.
const hoverQuery = "(hover: hover)";
const subscribeHover = (cb) => {
  const mq = window.matchMedia(hoverQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useCanHover = () => useSyncExternalStore(subscribeHover, () => window.matchMedia(hoverQuery).matches, () => true);

const Folder = ({ project, index }) => {
  const t = tintFor(index);
  const canHover = useCanHover();
  return (
    <div className="glass-folder w-full h-full" style={{ "--gf-front": t.front }}>
    <GlassFolder
      mode="peek"
      theme={t.theme}
      title={project.type}
      count={project.stack.length}
      suffix={project.stack.length === 1 ? "tool" : "tools"}
      items={[{ image: project.image, label: project.title }]}
      link={canHover ? project.link : undefined}
      showButton={canHover}
      newTab
      folder={{ scale: 0.92, radius: 20, blur: 0, tint: t.back, cardRatio: 0.62, spread: 1 }}
      customColors
      colors={t.colors}
      font={{ fontFamily: '"Hanken Grotesk Variable", system-ui, sans-serif' }}
      style={{ width: "100%", height: "100%" }}
    />
    </div>
  );
};

const Projects = () => (
  <section id="projects" className="sheet bg-ink text-paper px-5 md:px-10 pt-24 md:pt-32 pb-32 md:pb-40">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 md:grid-cols-12 items-end mb-14 md:mb-20"
      >
        <h2 className="md:col-span-8 font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
          Projects<span className="text-mute-dark text-3xl md:text-5xl align-top ml-2">{String(projects.length).padStart(2, "0")}</span>
        </h2>
        <p className="md:col-span-4 text-mute-dark md:text-lg leading-relaxed">
          Websites and automation I built, then a few design pieces.
          <span className="hidden [@media(hover:hover)]:inline"> Hover a folder to peek inside, click it to open the project.</span>
          <span className="[@media(hover:hover)]:hidden"> Tap a folder to peek inside, tap the title to open the project.</span>
        </p>
      </motion.div>

      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={i === 0 ? "sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-8 sm:items-end" : ""}
          >
            <div className="aspect-[1/0.85]">
              <Folder project={p} index={i} />
            </div>

            <div className={i === 0 ? "mt-4 sm:mt-0 sm:pb-6" : "mt-4"}>
              <h3 className={`font-display font-semibold leading-tight tracking-tight ${i === 0 ? "text-2xl md:text-4xl" : "text-xl"}`}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-paper/30 underline-offset-4 decoration-1 hover:decoration-accent hover:decoration-2"
                >
                  {p.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className="text-sm leading-snug text-mute-dark mt-1.5">{p.desc}</p>
              <ul className="flex flex-wrap gap-1.5 mt-3" aria-label={`Tech stack for ${p.title}`}>
                {p.stack.map((s) => (
                  <li key={s} className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-paper/25">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
