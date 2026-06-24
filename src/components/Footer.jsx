import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="section-shell flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-fog/60">
          © {new Date().getFullYear()} {profile.name}. Built from scratch.
        </p>
        <p className="font-mono text-xs text-fog/60">
          Designed & developed with React, Tailwind CSS & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
