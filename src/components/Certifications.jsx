import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="05 · Certifications"
          title="Credentials worth mentioning."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="glass rounded-2xl p-6 hover:border-signal/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-signal/10 grid place-items-center mb-4">
                <Award size={17} className="text-signal" />
              </div>
              <h3 className="font-display text-sm font-semibold mb-1.5">{c.title}</h3>
              <p className="text-xs text-fog mb-1">{c.issuer}</p>
              <span className="font-mono text-[10px] text-fog/60">{c.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
