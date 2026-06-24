import { motion } from "framer-motion";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { profile, education } from "../data/content";
import SectionHeading from "./SectionHeading";

const FACTS = [
  { label: "Degree", value: education.degree },
  { label: "Institute", value: education.school },
  { label: "Focus", value: education.focus },
  { label: "Status", value: education.status },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="section-shell grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-start">
        <div>
          <SectionHeading
            kicker="01 · About"
            title="Engineer first, student second."
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 text-fog text-base sm:text-[1.05rem] leading-relaxed max-w-xl"
          >
            <p>
              I'm a final-year Computer Science student at VIT Vellore with a strong interest in software
              engineering, problem solving, and building scalable applications. My primary focus is{" "}
              <span className="text-paper">C++ and Data Structures & Algorithms</span>, full-stack
              development with the <span className="text-paper">MERN stack</span>, and{" "}
              <span className="text-paper">cloud technologies on AWS</span>.
            </p>
            <p>
              I enjoy building products end to end — from designing backend services and APIs to
              developing responsive web applications and deploying them to the cloud. Through academic
              and personal projects, I've worked across web development, cloud computing, and software
              engineering to create practical, user-focused solutions.
            </p>
            <p>
              I also have experience with machine learning projects, including fraud detection and
              NLP-based applications, which gave me exposure to applying data-driven techniques to
              real-world problems. But my main interest lies in software development, backend systems,
              and building reliable applications at scale.
            </p>
            <p>
              I'm currently preparing for Software Development Engineer roles for 2026 — looking for an
              opportunity to contribute to impactful products while continuing to grow as an engineer.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 mt-10 max-w-xl"
          >
            {FACTS.map((f) => (
              <div key={f.label} className="glass rounded-xl px-4 py-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-signal mb-1">
                  {f.label}
                </div>
                <div className="text-sm text-paper font-medium">{f.value}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Profile / ID card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-signal/10 blur-[60px]" aria-hidden="true" />
          <div className="relative glass rounded-2xl p-7 sm:p-8">
            <div className="flex items-center justify-between mb-8">
              <span className="font-mono text-[10px] uppercase tracking-widest text-fog">
                Engineer ID
              </span>
              <Sparkles size={15} className="text-signal" />
            </div>

            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-signal to-ember grid place-items-center font-display text-2xl font-bold text-void mb-5">
              DS
            </div>

            <h3 className="font-display text-xl font-semibold mb-1">{profile.name}</h3>
            <p className="text-fog text-sm mb-6">{profile.roles.join(" · ")}</p>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2.5 text-sm text-fog">
                <GraduationCap size={15} className="text-signal" />
                {education.school}
              </div>
              <div className="flex items-center gap-2.5 text-sm text-fog">
                <MapPin size={15} className="text-signal" />
                {profile.location}
              </div>
            </div>

            <div className="flex items-center gap-2 mt-6 pt-5 border-t border-white/10">
              <span className="w-2 h-2 rounded-full bg-signal animate-glowPulse" />
              <span className="text-xs font-mono text-fog">
                Available for internships & full-time, 2026
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
