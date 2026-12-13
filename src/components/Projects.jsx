import { motion } from "framer-motion";
import { projects } from "../data";

// Three panel colours; the accent is kept for the first (featured) folder only.
const themes = {
  accent: { rim: "bg-[#F08A68]", panel: "bg-accent", text: "text-ink", sub: "text-ink", tag: "border-ink/35" },
  paper: { rim: "bg-[#CFCBC0]", panel: "bg-paper", text: "text-ink", sub: "text-mute", tag: "border-ink/20" },
  char: { rim: "bg-[#3B3B38]", panel: "bg-[#262624]", text: "text-paper", sub: "text-mute-dark", tag: "border-paper/25" },
};
const themeFor = (i) => (i === 0 ? themes.accent : i % 2 ? themes.paper : themes.char);

const ArrowUpRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FolderCard = ({ project, index }) => {
  const t = themeFor(index);
  const num = String(index + 1).padStart(2, "0");

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className={`folder group block rounded-[1.7rem] p-2 ${t.rim}`}
      aria-label={`${project.title}. ${project.desc} Built with ${project.stack.join(", ")}. Opens in a new tab.`}
    >
      <div className="relative aspect-[3/4.2] rounded-[1.3rem] overflow-hidden bg-ink">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          width="1200"
          height="675"
          className="folder-img absolute inset-x-0 top-0 w-full h-[70%] object-cover object-top"
        />

        <div className={`folder-panel absolute inset-x-0 bottom-0 ${t.panel} rounded-tr-[1.3rem]`}>
          {/* Folder tab and its slope */}
          <div className={`absolute bottom-full left-0 h-6 w-[40%] ${t.panel} rounded-tl-[1.3rem] rounded-tr-md`} aria-hidden="true" />
          <div
            className={`absolute bottom-full left-[calc(40%-2px)] h-6 w-9 ${t.panel}`}
            style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
            aria-hidden="true"
          />

          <div className={`relative h-full flex flex-col px-5 pb-5 pt-1 ${t.text}`}>
            <div className="flex items-start justify-between">
              <span className="folder-num font-display text-5xl font-medium leading-none tracking-tight">{num}</span>
              <span className="mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight />
              </span>
            </div>

            <div className="mt-auto">
              <p className={`text-xs font-semibold mb-1 ${t.sub}`}>{project.type}</p>
              <h3 className="font-display text-lg font-semibold leading-tight tracking-tight">{project.title}</h3>
              <div className="folder-desc">
                <p className={`overflow-hidden text-sm leading-snug mt-1.5 ${t.sub}`}>{project.desc}</p>
              </div>
              <ul className="flex flex-wrap gap-1.5 mt-3" aria-label="Tech stack">
                {project.stack.map((s) => (
                  <li key={s} className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${t.tag}`}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </a>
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
          Websites and automation I built, then a few design pieces. Open a folder to see the project.
        </p>
      </motion.div>

      <ul className="flex flex-wrap justify-center gap-5">
        {projects.map((p, i) => (
          <motion.li
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="w-full sm:w-[calc((100%-1.25rem)/2)] md:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
          >
            <FolderCard project={p} index={i} />
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
