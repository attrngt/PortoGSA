import { motion } from "framer-motion";
import { contacts } from "../data";

const Contact = () => (
  <footer id="contact" className="sheet bg-ink text-paper px-5 md:px-10 pt-24 md:pt-32 pb-10">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="font-display text-5xl md:text-8xl font-semibold tracking-tight leading-[0.95]">Get in touch</h2>
        <p className="mt-5 text-mute-dark md:text-lg max-w-md">
          For projects, internships or a chat about web and creative tech, email is the fastest way to reach me.
        </p>

        <a
          href={`mailto:${contacts.email}`}
          className="mt-12 inline-block font-display font-medium tracking-tight text-[clamp(1.6rem,6vw,4.5rem)] leading-tight break-all border-b-2 border-paper/30 hover:border-accent hover:text-accent transition-colors"
        >
          {contacts.email}
        </a>

        <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-3 text-lg">
          <li>
            <a href={contacts.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4 decoration-paper/40 hover:decoration-accent hover:text-accent transition-colors">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={contacts.instagram} target="_blank" rel="noreferrer" className="underline underline-offset-4 decoration-paper/40 hover:decoration-accent hover:text-accent transition-colors">
              Instagram
            </a>
          </li>
          <li>
            <a href="https://github.com/attrngt" target="_blank" rel="noreferrer" className="underline underline-offset-4 decoration-paper/40 hover:decoration-accent hover:text-accent transition-colors">
              GitHub
            </a>
          </li>
        </ul>
      </motion.div>

      <div className="mt-24 pt-6 border-t border-paper/15 flex flex-wrap justify-between gap-3 text-sm text-mute-dark">
        <span>© {new Date().getFullYear()} Attar Safaningrat</span>
        <a href="#home" className="hover:text-paper">Back to top</a>
      </div>
    </div>
  </footer>
);

export default Contact;
