import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { profile, education } from "../data/content";
import TypingRoles from "../hooks/TypingRoles";
import Terminal from "./Terminal";
import FloatingCode from "./FloatingCode";
import TechOrbit from "./TechOrbit";
import Particles from "./Particles";
import SocialBadge from "./SocialBadge";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <Particles />
      <div className="section-shell relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full glass"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-signal animate-glowPulse" />
            <span className="font-mono text-xs text-fog">Open to SDE roles — 2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight mb-5"
          >
            {profile.name}
            <br />
            <span className="text-fog font-normal text-2xl sm:text-3xl lg:text-[1.9rem] block mt-3 h-[1.4em]">
              <TypingRoles roles={profile.roles} />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-fog text-base sm:text-lg leading-relaxed max-w-md mb-8"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-signal text-void font-semibold text-sm hover:bg-ember transition-colors"
            >
              View Projects <ArrowUpRight size={16} />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/15 text-paper font-semibold text-sm hover:border-signal/50 hover:text-signal transition-colors"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-5"
          >
            <span className="flex items-center gap-1.5 text-xs text-fog font-mono">
              <MapPin size={13} /> {profile.location}
            </span>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-3">
              <SocialBadge href={profile.socials.github} label="GH" />
              <SocialBadge href={profile.socials.linkedin} label="IN" />
              <SocialBadge href={profile.socials.instagram} label="IG" />
            </div>
          </motion.div>
        </div>

        {/* Right: signature terminal visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="absolute inset-0 -m-10 rounded-full bg-signal/10 blur-[100px]" aria-hidden="true" />
          <TechOrbit />
          <div className="relative max-w-md mx-auto">
            <FloatingCode />
            <Terminal />
          </div>
          <p className="text-center font-mono text-[11px] text-fog/60 mt-4">
            {education.degree} · {education.focus}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
