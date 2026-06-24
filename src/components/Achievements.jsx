import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "../data/content";
import SectionHeading from "./SectionHeading";
// import GithubStats from "./GithubStats";

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="06 · Achievements"
          title="Milestones along the way."
        />

        <div className="grid sm:grid-cols-3 gap-5 mb-14">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="glass rounded-2xl p-6 hover:border-signal/30 transition-colors"
            >
              <Trophy size={17} className="text-signal mb-4" />
              <h3 className="font-display text-sm font-semibold mb-2">{a.title}</h3>
              <p className="text-xs text-fog leading-relaxed">{a.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="kicker mb-4">Live from GitHub</p>
          <GithubStats />
        </motion.div> */}
      </div>
    </section>
  );
}
