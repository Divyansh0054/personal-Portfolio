import { motion } from "framer-motion";
import { Code2, ArrowUpRight } from "lucide-react";
import { projects } from "../data/content";
import SectionHeading from "./SectionHeading";
import ProjectCover from "./ProjectCover";

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="04 · Featured Work"
          title="Projects I've shipped."
          description="A mix of ML systems, full-stack apps, and infra — each built to solve a real, specific problem."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group glass rounded-2xl p-5 flex flex-col hover:border-signal/30 hover:-translate-y-1.5 transition-all duration-300"
            >
              <ProjectCover accent={p.accent} />

              <h3 className="font-display text-base font-semibold mt-5 mb-2 tracking-tight">
                {p.title}
              </h3>
              <p className="text-sm text-signal/90 mb-2 leading-snug">{p.impact}</p>
              <p className="text-sm text-fog leading-relaxed mb-4 flex-1">{p.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] uppercase tracking-wide px-2 py-1 rounded-md border border-white/10 text-fog"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/10">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-fog hover:text-signal transition-colors"
                >
                  <Code2 size={14} /> Code
                </a>
                {p.demo ? (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-fog hover:text-signal transition-colors"
                  >
                    <ArrowUpRight size={14} /> Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-fog/40">
                    Code only
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
