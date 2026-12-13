import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projectCategories, projects } from "../data";

/*
  Projects as an archive: one folder per category (categories live in data.js).
  Up to three project screenshots peek out of the top, a frosted pocket holds
  the count and the category name, and the whole folder links to the
  category's page.

  Glass (anti-slop R-10, purpose-gate): Attar asked for frosted pockets, a
  deliberate override of the 1-2 element cap. The blur has a job here: it lets
  the screenshots show through the pocket, so the folder reads as "full of
  work" before it is opened. It is used on these folders only, nowhere else.
*/
const tilts = ["-7deg", "0deg", "7deg"];
const spots = ["left-[6%]", "left-1/2", "right-[6%]"];

const hexToRgb = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

const ArchiveFolder = ({ category, items }) => {
  const shown = items.slice(0, 3);
  // With fewer than three, keep the cards balanced around the middle.
  const slots = shown.length === 1 ? [1] : shown.length === 2 ? [0, 2] : [0, 1, 2];
  return (
    <Link
      to={`/projects/${category.id}`}
      className="archive group block rounded-[1.75rem]"
      aria-label={`${category.label}: ${items.length} ${items.length === 1 ? "project" : "projects"}. Open the folder.`}
      style={{ "--folder-rgb": hexToRgb(category.color), color: category.ink }}
    >
      <div className="relative aspect-[1/0.78]" aria-hidden="true">
        {/* Back panel */}
        <div className="absolute inset-x-[4%] top-[14%] bottom-[8%] rounded-[1.5rem]" style={{ background: category.color }} />

        {/* Screenshots peeking out */}
        {shown.map((p, i) => {
          const slot = slots[i];
          return (
            <div
              key={p.title}
              className={`archive-card absolute top-[4%] w-[34%] aspect-[4/5] rounded-xl overflow-hidden bg-paper shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)] ${spots[slot]} ${slot === 1 ? "z-[2]" : "z-[1]"}`}
              style={{ "--tilt": tilts[slot], "--lift": slot === 1 ? "-6%" : "0%", "--x": slot === 1 ? "-50%" : "0%" }}
            >
              {/* The 4:5 thumbnail when there is one, otherwise the screenshot */}
              <img src={p.thumb || p.image} alt="" loading="lazy" width="800" height="1000" className="w-full h-full object-cover object-top" />
            </div>
          );
        })}

        {/* Frosted pocket */}
        <div className="archive-pocket absolute inset-x-0 top-[40%] bottom-0 z-[3] rounded-[1.5rem] flex items-end justify-between gap-4 p-6 md:p-7">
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

const Projects = () => {
  const folders = projectCategories
    .map((c) => ({ category: c, items: projects.filter((p) => p.category === c.id) }))
    .filter((f) => f.items.length);

  return (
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
            The archive, sorted by kind of work. Open a folder to see every project inside it.
          </p>
        </motion.div>

        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {folders.map((f, i) => (
            <motion.li
              key={f.category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ArchiveFolder category={f.category} items={f.items} />
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
