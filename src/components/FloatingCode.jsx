import { motion } from "framer-motion";
import { codeSnippets } from "../data/content";

const POSITIONS = [
  "-top-6 -left-8 sm:-left-12 rotate-[-6deg]",
  "top-10 -right-6 sm:-right-10 rotate-[5deg]",
  "-bottom-8 left-6 sm:left-10 rotate-[4deg]",
];

export default function FloatingCode() {
  return (
    <>
      {codeSnippets.map((snip, i) => (
        <motion.div
          key={snip.lang}
          className={`hidden sm:block absolute ${POSITIONS[i]} w-[180px] rounded-lg border border-white/10 bg-carbon/90 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.4)] px-3 py-2.5 z-20`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + i * 0.2, duration: 0.6 }}
        >
          <div
            className="font-mono text-[10px] text-fog mb-1.5 animate-floatSlow"
            style={{ animationDelay: `${i * 0.7}s` }}
          >
            {snip.lang}
          </div>
          <div
            className="font-mono text-[10.5px] leading-snug text-paper/90 space-y-0.5 animate-floatSlow"
            style={{ animationDelay: `${i * 0.7}s` }}
          >
            {snip.body.map((line, li) => (
              <div key={li} className={line.trim().startsWith("@") || line.includes("def ") || line.includes("const") ? "text-signal" : ""}>
                {line || "\u00A0"}
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </>
  );
}
