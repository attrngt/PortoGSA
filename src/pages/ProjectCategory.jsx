import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { projectCategories, projects } from "../data";

/*
  /projects/:id. Every project in one category, in the order of data.js.
  Each project gets a full-width screenshot, its details and a link. Projects
  alternate sides on wide screens so a long list keeps a rhythm.
*/
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const BackLink = ({ className = "" }) => (
  <Link to="/#projects" className={`inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 decoration-1 hover:decoration-2 ${className}`}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M20 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    All projects
  </Link>
);

const ProjectCategory = () => {
  const { id } = useParams();
  const category = projectCategories.find((c) => c.id === id);
  const items = projects.filter((p) => p.category === id);
  const others = projectCategories.filter((c) => c.id !== id && projects.some((p) => p.category === c.id));

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = category ? `${category.label} | Attar Safaningrat` : "Projects | Attar Safaningrat";
    return () => {
      document.title = "Attar Safaningrat | Portfolio";
    };
  }, [category]);

  if (!category || !items.length) {
    return (
      <main id="home" className="min-h-[70svh] px-5 md:px-10 pt-36 pb-24 max-w-3xl mx-auto">
        <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight">This folder is empty</h1>
        <p className="mt-4 text-mute text-lg">There is no project category called "{id}". It may have been renamed.</p>
        <BackLink className="mt-8" />
      </main>
    );
  }

  return (
    <main id="home" className="px-5 md:px-10 pt-32 md:pt-36 pb-32 md:pb-40">
      <div className="max-w-6xl mx-auto">
        <BackLink />
        <header className="mt-8 mb-16 md:mb-24 grid gap-4 md:grid-cols-12 items-end">
          <h1 className="md:col-span-9 font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">
            {category.label}
            <span className="text-mute text-3xl md:text-5xl align-top ml-2">{String(items.length).padStart(2, "0")}</span>
          </h1>
          <span className="md:col-span-3 md:justify-self-end h-3 w-16 rounded-full" style={{ background: category.color }} aria-hidden="true" />
        </header>

        <ol className="space-y-20 md:space-y-28">
          {items.map((p, i) => (
            <motion.li {...reveal} key={p.title} className="grid gap-8 md:grid-cols-12 md:items-center">
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className={`block md:col-span-7 rounded-2xl overflow-hidden bg-paper-2 border border-ink/10 ${i % 2 ? "md:order-2" : ""}`}
              >
                <img
                  src={p.image}
                  alt=""
                  width="1200"
                  height="750"
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : undefined}
                  className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
              </a>
              <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : ""}`}>
                <p className="text-sm font-semibold text-mute tabular-nums">
                  {String(i + 1).padStart(2, "0")} · {p.type}
                </p>
                <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight leading-tight">{p.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-mute">{p.desc}</p>
                <ul className="flex flex-wrap gap-1.5 mt-5" aria-label="Tech stack">
                  {p.stack.map((s) => (
                    <li key={s} className="text-xs font-medium px-2.5 py-1 rounded-md border border-ink/20">
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 h-11 px-5 inline-flex items-center rounded-full bg-ink text-paper font-semibold hover:bg-accent hover:text-ink active:opacity-90 transition-colors"
                >
                  Open project
                  <span className="sr-only">: {p.title} (opens in a new tab)</span>
                </a>
              </div>
            </motion.li>
          ))}
        </ol>

        {others.length > 0 && (
          <nav aria-label="Other project folders" className="mt-28 pt-10 border-t border-ink/15 flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <span className="text-sm text-mute">Other folders</span>
            {others.map((c) => (
              <Link key={c.id} to={`/projects/${c.id}`} className="font-display text-2xl font-semibold tracking-tight underline underline-offset-4 decoration-1 hover:decoration-accent hover:decoration-2">
                {c.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  );
};

export default ProjectCategory;
