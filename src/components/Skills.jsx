import { motion } from "framer-motion";
import { skills } from "../data/content";
import SectionHeading from "./SectionHeading";

const CATEGORY_ICON = {
  "Programming Languages": "{ }",
  Frontend: "◧",
  Backend: "◨",
  Database: "▤",
  "Machine Learning": "∿",
  Tools: "⚙",
};

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" className="relative py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="03 · Skills"
          title="The stack I build with."
          description="Organized by where it sits in a real system — not a percentage in sight."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="glass rounded-2xl p-6 hover:border-signal/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-signal text-base w-8 h-8 grid place-items-center rounded-lg bg-signal/10">
                  {CATEGORY_ICON[category] || "◆"}
                </span>
                <h3 className="font-display text-sm font-semibold tracking-tight">{category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg border border-white/10 text-fog hover:text-signal hover:border-signal/40 hover:bg-signal/5 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
