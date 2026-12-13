import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projectCategories, projects } from "../data";

/*
  Projects: featured work first (projects with featured: true in data.js),
  then "More", the archive. One folder per category; up to three paper
  sheets stand in it with the project title and its first two tools, all the
  same size and lined up, and the whole folder links to the category's page.

  Glass (anti-slop R-10, purpose-gate): Attar asked for frosted pockets, a
  deliberate override of the 1-2 element cap. The blur lets the sheets show
  through the pocket, so the folder reads as "full of work" before it is
  opened. It is used on these folders only, nowhere else.
*/
const EASE = [0.22, 1, 0.36, 1];

// Sheet columns, in % of the folder width, for 1, 2 or 3 sheets.
const columns = { 1: [36], 2: [20, 52], 3: [6, 36, 66] };

const hexToRgb = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

const ArchiveFolder = ({ category, items }) => {
  const shown = items.slice(0, 3);
  const lefts = columns[shown.length];
  return (
    <Link
      to={`/projects/${category.id}`}
      className="archive group block rounded-[1.75rem]"
      aria-label={`${category.label}: ${items.length} ${items.length === 1 ? "project" : "projects"}. Open the folder.`}
      style={{ "--folder-rgb": hexToRgb(category.color), color: category.ink }}
    >
      <div className="archive-box relative aspect-[1/0.8]" aria-hidden="true">
        {/* Back panel */}
        <div className="absolute inset-x-[4%] top-[14%] bottom-[8%] rounded-[1.5rem]" style={{ background: category.color }} />

        {/* Paper sheets: title and the first two tools */}
        {shown.map((p, i) => (
          <div
            key={p.title}
            className="archive-sheet absolute top-[5%] w-[28%] h-[62%] z-[1] rounded-lg bg-[#FBFAF7] text-ink p-[2.4cqw] flex flex-col shadow-[0_6px_16px_-8px_rgba(0,0,0,0.45)]"
            style={{ left: `${lefts[i]}%`, "--i": i }}
          >
            <p className="font-display font-semibold leading-[1.1] tracking-tight text-[3.6cqw] line-clamp-4">{p.title}</p>
            <ul className="mt-[1.8cqw] flex flex-wrap gap-[1cqw]">
              {p.stack.slice(0, 2).map((s) => (
                <li key={s} className="text-[2.5cqw] leading-none font-medium text-mute border border-ink/15 rounded-full px-[1.4cqw] py-[0.9cqw] whitespace-nowrap max-w-full overflow-hidden text-ellipsis">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Frosted pocket */}
        <div className="archive-pocket absolute inset-x-0 top-[44%] bottom-0 z-[3] rounded-[1.5rem] flex items-end justify-between gap-4 p-6 md:p-7">
          <div>
            <p className="text-sm font-semibold opacity-80">
              {items.length} {items.length === 1 ? "project" : "projects"}
            </p>
            <p className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-none mt-1.5">{category.label}</p>
          </div>
          <svg className="archive-arrow shrink-0 mb-1" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

// A featured project: the screenshot large, then type, title, summary and tools.
const FeaturedCard = ({ project, index }) => (
  <a href={project.link} target="_blank" rel="noopener noreferrer" className="featured group block">
    <div className="overflow-hidden rounded-[1.5rem] bg-paper-2 aspect-[16/10]">
      <img
        src={project.image}
        alt=""
        loading="lazy"
        width="1600"
        height="1000"
        className="featured-img w-full h-full object-cover object-top"
      />
    </div>
    <div className="mt-6 flex items-start justify-between gap-6">
      <div>
        <p className="text-sm text-mute-dark">
          {String(index + 1).padStart(2, "0")} · {project.type}
        </p>
        <h4 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.05] mt-2">{project.title}</h4>
        <p className="text-mute-dark mt-3 max-w-md leading-relaxed">{project.desc}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="text-xs font-medium text-paper/80 border border-paper/20 rounded-full px-3 py-1.5">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <span className="featured-arrow shrink-0 mt-7 grid place-items-center w-12 h-12 rounded-full border border-paper/25">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="sr-only">Open {project.title} in a new tab</span>
      </span>
    </div>
  </a>
);

const rise = (i = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, delay: i * 0.08, ease: EASE },
});

const Projects = () => {
  const folders = projectCategories
    .map((c) => ({ category: c, items: projects.filter((p) => p.category === c.id) }))
    .filter((f) => f.items.length);
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="sheet bg-ink text-paper px-5 md:px-10 pt-24 md:pt-32 pb-32 md:pb-40">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid gap-6 md:grid-cols-12 items-end mb-14 md:mb-20"
        >
          <h2 className="md:col-span-8 font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
            Projects<span className="text-mute-dark text-3xl md:text-5xl align-top ml-2">{String(projects.length).padStart(2, "0")}</span>
          </h2>
          <p className="md:col-span-4 text-mute-dark md:text-lg leading-relaxed">
            Two picks up front, then the archive. Open a folder to see every project inside it.
          </p>
        </motion.div>

        {featured.length > 0 && (
          <>
            <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight mb-8">Featured projects</h3>
            <ul className="grid gap-x-10 gap-y-16 md:grid-cols-2 mb-24 md:mb-32">
              {featured.map((p, i) => (
                <motion.li key={p.title} {...rise(i % 2)}>
                  <FeaturedCard project={p} index={i} />
                </motion.li>
              ))}
            </ul>
            <div className="flex items-baseline justify-between gap-6 border-t border-paper/15 pt-8 mb-10 md:mb-12">
              <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">More</h3>
              <p className="text-mute-dark text-sm md:text-base">Every project, sorted by kind of work.</p>
            </div>
          </>
        )}

        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {folders.map((f, i) => (
            <motion.li key={f.category.id} {...rise(i % 3)}>
              <ArchiveFolder category={f.category} items={f.items} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
