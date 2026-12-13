import {
  siElementor,
  siFigma,
  siGooglesheets,
  siHtml5,
  siLine,
  siPhp,
  siPhpmyadmin,
  siReact,
  siTailwindcss,
  siVercel,
  siWordpress,
} from "simple-icons";

/*
  Tech stack chips with the tool's logo (Simple Icons, CC0). Names must match
  the `stack` entries in data.js exactly; a tool without a logo here (or
  without one in Simple Icons, like SQL or Adobe Illustrator) shows its name
  only. How to add one is in instruction.md (A1).
*/
const logos = {
  WordPress: siWordpress,
  PHP: siPhp,
  HTML: siHtml5,
  Elementor: siElementor,
  phpMyAdmin: siPhpmyadmin,
  "Google Sheets": siGooglesheets,
  "LINE Messaging API": siLine,
  Vercel: siVercel,
  React: siReact,
  "Tailwind CSS": siTailwindcss,
  Figma: siFigma,
};

export const TechLogo = ({ name, size = 16 }) => {
  const icon = logos[name];
  if (!icon) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d={icon.path} />
    </svg>
  );
};

const TechStack = ({ stack, tone = "light", className = "" }) => (
  <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Tech stack">
    {stack.map((s) => (
      <li
        key={s}
        className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-full border ${
          tone === "dark" ? "border-paper/20 text-paper/85" : "border-ink/15 text-ink/80"
        }`}
      >
        <TechLogo name={s} size={14} />
        {s}
      </li>
    ))}
  </ul>
);

export default TechStack;
