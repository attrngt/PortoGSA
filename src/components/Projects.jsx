import { motion } from "framer-motion";
import { projects } from "../data";

/*
  Each project is a solid paper folder with its screenshot tucked inside.
  Hover or keyboard focus lifts the screenshot out of the pocket (styles in
  index.css), the whole card is one link to the project, and the tech stack
  is listed under the folder.
  Three colours: the accent for the first (featured) folder, then paper and
  charcoal alternating, matching the page's light and dark sheets. The back
  panel is a shade darker than the pocket so the folder reads as two layers.
*/
const tints = {
  accent: { back: "bg-[#C93A14]", front: "bg-accent", text: "text-ink", sub: "text-ink", btn: "bg-ink text-paper" },
  paper: { back: "bg-[#D3CFC3]", front: "bg-paper-2", text: "text-ink", sub: "text-mute", btn: "bg-ink text-paper" },
  char: { back: "bg-[#2A2A28]", front: "bg-[#353533]", text: "text-paper", sub: "text-[#B5B3AC]", btn: "bg-paper text-ink" },
};
const tintFor = (i) => (i === 0 ? tints.accent : i % 2 ? tints.paper : tints.char);
const tilts = ["-3deg", "2.5deg", "-1.5deg", "3deg", "-2.5deg", "1.5deg", "-2deg"];

const ArrowUpRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Folder = ({ project, index }) => {
  const t = tintFor(index);
  const tools = project.stack.length;
  return (
    <div className="relative aspect-[1/0.85]" aria-hidden="true">
      {/* Back panel and its tab */}
      <div className={`absolute left-0 top-[15%] h-[12%] w-[40%] rounded-t-[1.1rem] ${t.back}`} />
      <div className={`absolute inset-x-0 top-[22%] bottom-0 rounded-[1.25rem] rounded-tl-none ${t.back}`} />

      {/* Screenshot inside the folder */}
      <div
        className="folder-shot absolute left-1/2 top-[28%] w-[74%] aspect-[16/10] rounded-xl overflow-hidden bg-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]"
        style={{ "--tilt": tilts[index % tilts.length] }}
      >
        <img src={project.image} alt="" loading="lazy" width="1200" height="750" className="w-full h-full object-cover object-top" />
      </div>

      {/* Front pocket */}
      <div className={`folder-front absolute inset-x-0 top-[50%] bottom-0 rounded-[1.25rem] ${t.front} ${t.text} flex items-end justify-between gap-3 p-5 md:p-6`}>
        <div>
          <p className="font-semibold leading-tight">{project.type}</p>
          <p className={`text-sm mt-0.5 ${t.sub}`}>
            {tools} {tools === 1 ? "tool" : "tools"}
          </p>
        </div>
        <span className={`folder-arrow grid place-items-center size-10 rounded-full shrink-0 ${t.btn}`}>
          <ArrowUpRight />
        </span>
      </div>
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
        className="grid gap-6 md:grid-cols-12 items-end mb-10 md:mb-14"
      >
        <h2 className="md:col-span-8 font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
          Projects<span className="text-mute-dark text-3xl md:text-5xl align-top ml-2">{String(projects.length).padStart(2, "0")}</span>
        </h2>
        <p className="md:col-span-4 text-mute-dark md:text-lg leading-relaxed">
          Websites and automation I built, then a few design pieces. Open a folder to see the project.
        </p>
      </motion.div>

      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={i === 0 ? "sm:col-span-2" : ""}
          >
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className={`folder group block rounded-[1.25rem] ${i === 0 ? "sm:grid sm:grid-cols-2 sm:gap-8 sm:items-end" : ""}`}
            >
              <Folder project={p} index={i} />

              <div className={i === 0 ? "mt-4 sm:mt-0 sm:pb-4" : "mt-4"}>
                <h3
                  className={`font-display font-semibold leading-tight tracking-tight underline decoration-paper/30 underline-offset-4 decoration-1 group-hover:decoration-accent group-hover:decoration-2 ${i === 0 ? "text-2xl md:text-4xl" : "text-xl"}`}
                >
                  {p.title}
                  <span className="sr-only"> ({p.type}, opens in a new tab)</span>
                </h3>
                <p className="text-sm leading-snug text-mute-dark mt-1.5">{p.desc}</p>
                <ul className="flex flex-wrap gap-1.5 mt-3" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-paper/25">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
