import { motion } from "framer-motion";
import { events, certificates, courses } from "../data";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const Experience = () => (
  <section id="experience" className="sheet bg-paper px-5 md:px-10 pt-24 md:pt-32 pb-32 md:pb-40">
    <div className="max-w-6xl mx-auto grid gap-14 lg:grid-cols-12">
      <motion.div {...reveal} className="lg:col-span-4 lg:sticky lg:top-28 self-start">
        <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95]">Experience</h2>
        <p className="mt-5 text-mute leading-relaxed max-w-xs">
          Committees and events I worked on, plus the courses and certificates behind my skills.
        </p>
      </motion.div>

      <div className="lg:col-span-8 space-y-20">
        {/* Events */}
        <div>
          <h3 className="text-sm font-semibold text-mute mb-2">Events and committees</h3>
          <ul className="border-t border-ink/15">
            {events.map((e) => (
              <motion.li
                {...reveal}
                key={e.name}
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[7rem_1fr_auto] items-center gap-x-6 gap-y-1 py-5 border-b border-ink/15"
              >
                <div className="hidden md:block w-28 h-20 rounded-xl overflow-hidden bg-paper-2">
                  <img src={e.image} alt={e.name} loading="lazy" width="1200" height="900" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500" />
                </div>
                <div>
                  <p className="font-display text-xl md:text-2xl font-semibold tracking-tight">{e.name}</p>
                  <p className="text-mute">{e.role}</p>
                </div>
                <span className="text-sm text-mute tabular-nums">{e.year}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Certificates */}
        <div>
          <h3 className="text-sm font-semibold text-mute mb-5">Certificates</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {certificates.map((c) => (
              <motion.figure {...reveal} key={c.title}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-paper-2 border border-ink/10">
                  <img src={c.image} alt={`Certificate: ${c.title}`} loading="lazy" width="1200" height="900" className="w-full h-full object-cover" />
                </div>
                <figcaption className="mt-3">
                  <p className="font-semibold">{c.title}</p>
                  <p className="text-sm text-mute">
                    {c.issuer}, {c.date}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <h3 className="text-sm font-semibold text-mute mt-14 mb-2">Courses at DQLab</h3>
          <ul className="border-t border-ink/15">
            {courses.map((c) => (
              <li key={c.title} className="border-b border-ink/15">
                <a
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="font-medium group-hover:underline underline-offset-4">{c.title}</span>
                  <span className="text-sm text-mute whitespace-nowrap">
                    {c.date}, <span className="underline underline-offset-4">verify</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
