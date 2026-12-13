import { useState } from "react";
import { motion } from "framer-motion";
import IdCard from "./IdCard";
import profile from "../assets/profile.webp";
import { education, tools } from "../data";

const copy = {
  EN: {
    title: "About",
    p1: "I'm a Media Production student at Universitas Indonesia with a strong interest in software development and the wider world of IT. I'm especially curious about human-computer interaction and creative technology: how people use digital products, and how technology can open up new ways to create.",
    p2: "I'm eager to keep growing, strengthen my skills through hands-on projects, and learn to build things that are useful and easy to use. Right now that means working on promedui.com as a Junior Engineer at POLAR Lab.",
    edu: "Education",
    tools: "Tools I use",
  },
  ID: {
    title: "Tentang",
    p1: "Saya mahasiswa Produksi Media di Universitas Indonesia yang tertarik pada pengembangan software dan dunia IT. Saya paling penasaran dengan interaksi manusia dan komputer serta teknologi kreatif: bagaimana orang memakai produk digital, dan bagaimana teknologi membuka cara baru untuk berkarya.",
    p2: "Saya ingin terus berkembang, menguatkan skill lewat proyek nyata, dan belajar membuat hal yang berguna serta mudah dipakai. Saat ini saya mengerjakan promedui.com sebagai Junior Engineer di POLAR Lab.",
    edu: "Pendidikan",
    tools: "Tools yang saya pakai",
  },
};

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const About = () => {
  const [lang, setLang] = useState("EN");
  const t = copy[lang];

  return (
    <section id="about" className="sheet bg-paper-2 px-5 md:px-10 pb-32 md:pb-40">
      <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-12">
        {/* The card hangs from the section's top edge */}
        <div className="lg:col-span-5 flex justify-center">
          <IdCard photo={profile} />
        </div>

        <div className="lg:col-span-7 lg:pt-28">
          <motion.div {...reveal} className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-5xl md:text-7xl font-semibold tracking-tight">{t.title}</h2>
            <div className="inline-flex rounded-full bg-paper p-1 text-xs font-semibold" role="group" aria-label="Language">
              {["EN", "ID"].map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-3.5 py-1.5 rounded-full transition ${lang === l ? "bg-ink text-paper" : "text-mute hover:text-ink"}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal} key={lang} className="space-y-5 text-lg md:text-xl leading-relaxed max-w-2xl" lang={lang === "ID" ? "id" : "en"}>
            <p>{t.p1}</p>
            <p className="text-mute">{t.p2}</p>
          </motion.div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <motion.div {...reveal}>
              <h3 className="text-sm font-semibold text-mute mb-4">{t.edu}</h3>
              <ul className="divide-y divide-ink/10 border-y border-ink/10">
                {education.map((e) => (
                  <li key={e.campus} className="py-3.5">
                    <p className="font-semibold">{e.campus}</p>
                    <p className="text-sm text-mute">
                      {e.major}, {e.year}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...reveal}>
              <h3 className="text-sm font-semibold text-mute mb-4">{t.tools}</h3>
              <p className="font-display text-2xl leading-snug tracking-tight">
                {tools.map((tool, i) => (
                  <span key={tool}>
                    {tool}
                    {i < tools.length - 1 && <span className="text-mute">, </span>}
                  </span>
                ))}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
