import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="02 · Experience"
          title="Where I've built things."
          description="A short but dense timeline — internship work and ongoing development roles."
        />

        <div className="relative max-w-2xl">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-signal via-white/10 to-transparent" />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-12"
              >
                <span className="absolute left-0 top-1 w-[31px] h-[31px] rounded-full glass grid place-items-center">
                  <Briefcase size={14} className="text-signal" />
                </span>

                <div className="glass rounded-xl p-6 hover:border-signal/30 transition-colors">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                    <span className="font-mono text-[11px] text-signal">{item.period}</span>
                  </div>
                  <p className="text-sm text-fog mb-4">{item.org}</p>
                  <p className="text-sm text-fog/90 leading-relaxed mb-4">{item.summary}</p>
                  <ul className="space-y-1.5 mb-4">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-paper/80">
                        <span className="text-signal mt-1.5 w-1 h-1 rounded-full bg-signal shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full border border-white/10 text-fog"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
