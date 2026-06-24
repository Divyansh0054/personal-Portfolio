import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ArrowUpRight } from "lucide-react";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useTheme } from "../context/theme-context";
import { profile } from "../data/content";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certs" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_ITEMS.map((i) => i.id));
  const { theme, toggleTheme } = useTheme();

  const handleNavClick = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4">
      <div className="section-shell !max-w-5xl">
        <nav className="glass rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
          <button
            onClick={() => handleNavClick("home")}
            className="font-display font-semibold text-sm sm:text-base tracking-tight flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-signal animate-glowPulse" />
            {profile.name}
          </button>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1 font-mono text-xs uppercase tracking-wide">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                    active === item.id
                      ? "text-signal bg-signal/10"
                      : "text-fog hover:text-paper"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 grid place-items-center rounded-lg border border-white/10 text-fog hover:text-signal hover:border-signal/40 transition-colors"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wide px-4 py-2 rounded-lg bg-signal text-void font-semibold hover:bg-ember transition-colors"
            >
              Resume <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-paper"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden glass rounded-2xl mt-2 overflow-hidden"
            >
              <ul className="flex flex-col p-2 font-mono text-sm uppercase tracking-wide">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg ${
                        active === item.id ? "text-signal bg-signal/10" : "text-fog"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li className="flex items-center justify-between px-4 py-3">
                  <button
                    onClick={toggleTheme}
                    className="flex items-center gap-2 text-fog text-xs"
                  >
                    {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                    {theme === "dark" ? "Light mode" : "Dark mode"}
                  </button>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="text-xs px-3 py-2 rounded-lg bg-signal text-void font-semibold"
                  >
                    Resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
