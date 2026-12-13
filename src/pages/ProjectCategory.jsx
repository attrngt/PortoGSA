import { Fragment, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import LoopBand from "../components/LoopBand";
import TechStack from "../components/TechStack";
import { projectCategories, projects } from "../data";

/*
  /projects/:id. Every project in one category, in the order of data.js.
  Each project is a compact card: screenshot, details, tech stack with logos
  and a link. The "code ✦ solve ✦ build" loop runs between projects.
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
    <main id="home" className="px-5 md:px-10 pt-32 md:pt-36 pb-32 md:pb-40 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <BackLink />
        <header className="mt-8 mb-12 md:mb-16 grid gap-4 md:grid-cols-12 items-end">
          <h1 className="md:col-span-9 font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95]">
            {category.label}
            <span className="text-mute text-3xl md:text-5xl align-top ml-2">{String(items.length).padStart(2, "0")}</span>
          </h1>
          <span className="md:col-span-3 md:justify-self-end h-3 w-16 rounded-full" style={{ background: category.color }} aria-hidden="true" />
        </header>

        <ol>
          {items.map((p, i) => (
            <Fragment key={p.title}>
              {i > 0 && (
                <li aria-hidden="true" className="list-none">
                  <LoopBand className="my-10 md:my-14 -mx-5 md:-mx-10 text-ink" curve={90} size={56} />
                </li>
              )}
              <motion.li {...reveal} className="list-none">
                <article className="grid gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center rounded-2xl border border-ink/12 bg-[#FBFAF7] p-3 sm:pr-7">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block rounded-xl overflow-hidden bg-paper-2"
                  >
                    <img
                      src={p.image}
                      alt=""
                      width="1600"
                      height="1000"
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : undefined}
                      className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </a>
                  <div className="px-2 pb-3 sm:p-0">
                    <p className="text-sm font-semibold text-mute tabular-nums">
                      {String(i + 1).padStart(2, "0")} · {p.type}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight">{p.title}</h2>
                    <p className="mt-2 leading-relaxed text-mute">{p.desc}</p>
                    <TechStack stack={p.stack} className="mt-4" />
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 h-10 px-4 inline-flex items-center rounded-full bg-ink text-paper text-sm font-semibold hover:bg-accent hover:text-ink active:opacity-90 transition-colors"
                    >
                      Open project
                      <span className="sr-only">: {p.title} (opens in a new tab)</span>
                    </a>
                  </div>
                </article>
              </motion.li>
            </Fragment>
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
