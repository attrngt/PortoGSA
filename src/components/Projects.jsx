import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import Folder from "./Folder";
import LoopBand from "./LoopBand";
import { TechLogo } from "./TechStack";
import { projectCategories, projects } from "../data";

/*
  Projects: featured work first (featured: true in data.js), the
  "code ✦ solve ✦ build" loop, then "More": one React Bits Folder per
  category, the same component as the certificates but in its glass variant.
  Opening a folder spreads paper sheets with each project's title and first
  two tools; a sheet, or the link under the folder, opens the category page.

  Glass (anti-slop R-10, purpose-gate): Attar asked for glass folders, a
  deliberate override of the 1-2 element cap. It is used on these folders only.
*/
const EASE = [0.22, 1, 0.36, 1];
const MAX_PER_FOLDER = 6;
const narrowQuery = "(max-width: 639px)";

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
});

// A project on a folder page: title and the first two tools. Sized to the page (cqw).
const Sheet = ({ p }) => (
  <div className="h-full flex flex-col p-[9%] text-left text-ink [container-type:inline-size]">
    <p className="text-[8cqw] font-semibold text-mute">{p.type}</p>
    <p className="mt-[4cqw] font-display text-[11cqw] font-semibold leading-[1.1] tracking-tight">{p.title}</p>
    <ul className="mt-auto flex flex-col gap-[3cqw]">
      {p.stack.slice(0, 2).map((s) => (
        <li key={s} className="flex items-center gap-[3cqw] text-[8cqw] font-medium text-ink/75">
          <TechLogo name={s} size="1.1em" />
          {s}
        </li>
      ))}
    </ul>
  </div>
);

// A featured project: a small screenshot beside its details, the whole card links out.
const FeaturedCard = ({ project }) => (
  <a href={project.link} target="_blank" rel="noopener noreferrer" className="featured group grid grid-cols-[40%_1fr] gap-5 items-center rounded-2xl border border-paper/12 p-3 pr-5 hover:border-paper/30 transition-colors">
    <div className="overflow-hidden rounded-xl bg-paper-2 aspect-[4/3]">
      <img src={project.image} alt="" loading="lazy" width="1600" height="1000" className="featured-img w-full h-full object-cover object-top" />
    </div>
    <div className="min-w-0">
      <p className="text-xs text-mute-dark">{project.type}</p>
      <h4 className="font-display text-xl md:text-2xl font-semibold tracking-tight leading-tight mt-1">{project.title}</h4>
      <p className="text-sm text-mute-dark mt-2 leading-relaxed line-clamp-2">{project.desc}</p>
      <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
        Open project
        <svg className="featured-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">: {project.title} (opens in a new tab)</span>
      </p>
    </div>
  </a>
);

const Projects = () => {
  const navigate = useNavigate();
  const [narrow] = useState(() => typeof window !== "undefined" && window.matchMedia(narrowQuery).matches);
  const folders = projectCategories
    .map((c) => ({ category: c, items: projects.filter((p) => p.category === c.id) }))
    .filter((f) => f.items.length);
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="sheet bg-ink text-paper px-5 md:px-10 pt-24 md:pt-32 pb-32 md:pb-40 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div {...rise()} className="grid gap-6 md:grid-cols-12 items-end mb-12 md:mb-16">
          <h2 className="md:col-span-8 font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
            Projects<span className="text-mute-dark text-3xl md:text-5xl align-top ml-2">{String(projects.length).padStart(2, "0")}</span>
          </h2>
          <p className="md:col-span-4 text-mute-dark md:text-lg leading-relaxed">
            Two picks up front, then the archive. Open a folder to see every project inside it.
          </p>
        </motion.div>

        {featured.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-mute-dark mb-5">Featured projects</h3>
            <ul className="grid gap-4 lg:grid-cols-2">
              {featured.map((p, i) => (
                <motion.li key={p.title} {...rise(i % 2)}>
                  <FeaturedCard project={p} />
                </motion.li>
              ))}
            </ul>
          </>
        )}
      </div>

      <LoopBand className="my-14 md:my-20 -mx-5 md:-mx-10 text-paper" curve={160} size={72} />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 mb-6">
          <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">More</h3>
          <p className="text-mute-dark text-sm">Open a folder, then pick a project to see its page.</p>
        </div>

        <ul className="grid gap-x-6 gap-y-16 sm:grid-cols-2 md:grid-cols-3 pt-10">
          {folders.map(({ category, items }) => (
            <li key={category.id} className="relative flex flex-col items-center text-center hover:z-10 focus-within:z-10">
              <Folder
                label={category.label}
                items={items.slice(0, MAX_PER_FOLDER).map((p) => ({ title: p.title, content: <Sheet p={p} /> }))}
                variant="glass"
                theme="dark"
                color={category.color}
                paperColor="#FBFAF7"
                tabPosition="left"
                layout="spread"
                zoomOnClick={false}
                onItemClick={() => navigate(`/projects/${category.id}`)}
                draggable={false}
                tilt={0.3}
                bounce={0.25}
                size={narrow ? 0.7 : 1}
              />
              <Link
                to={`/projects/${category.id}`}
                className="archive mt-4 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-1 hover:decoration-2"
              >
                {category.label}
                <svg className="archive-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <p className="text-sm text-mute-dark">
                {items.length} {items.length === 1 ? "project" : "projects"}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
