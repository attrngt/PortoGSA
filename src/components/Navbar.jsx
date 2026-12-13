import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const links = [
  { name: "About", href: "/#about" },
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Contact", href: "/#contact" },
];

// One solid ink pill: readable over both the paper and the ink sections.
const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Main"
        className="pointer-events-auto bg-ink text-paper rounded-full pl-5 pr-2 py-2 flex items-center gap-6 ring-1 ring-white/15 shadow-[0_6px_24px_rgba(20,20,20,0.18)] w-full max-w-md md:w-auto md:max-w-none relative"
      >
        <Link to="/#home" className="font-display font-bold text-sm tracking-tight mr-auto md:mr-2">
          AttarNgt
        </Link>
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.name}>
              <Link to={l.href} className="block px-3.5 py-2 text-sm rounded-full text-paper/80 hover:text-paper hover:bg-white/10 transition">
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="md:hidden text-sm font-semibold px-4 py-2 rounded-full bg-white/10"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        {open && (
          <ul id="mobile-menu" className="md:hidden absolute top-full mt-2 inset-x-0 bg-ink rounded-3xl p-2">
            {links.map((l) => (
              <li key={l.name}>
                <Link to={l.href} onClick={() => setOpen(false)} className="block px-4 py-3 rounded-2xl text-paper hover:bg-white/10">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
