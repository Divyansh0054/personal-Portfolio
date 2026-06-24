import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { terminalLines } from "../data/content";

export default function Terminal() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIdx >= terminalLines.length) {
      // Intentional: marks the typewriter sequence complete once all lines are typed.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(true);
      return;
    }
    const current = terminalLines[lineIdx];
    if (charIdx < current.text.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), current.type === "cmd" ? 38 : 12);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIdx((i) => i + 1);
      setCharIdx(0);
    }, current.type === "cmd" ? 280 : 420);
    return () => clearTimeout(t);
  }, [lineIdx, charIdx]);

  return (
    <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#0D0D0F] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#161618] border-b border-white/5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-[11px] text-fog">divyansh@build — zsh</span>
      </div>

      {/* Body */}
      <div className="p-5 font-mono text-[13px] leading-relaxed min-h-[230px] sm:min-h-[260px]">
        {terminalLines.slice(0, lineIdx).map((l, i) => (
          <Line key={i} line={l} full />
        ))}
        {lineIdx < terminalLines.length && (
          <Line line={{ ...terminalLines[lineIdx], text: terminalLines[lineIdx].text.slice(0, charIdx) }} />
        )}
        {!done && <span className="inline-block w-2 h-[14px] bg-signal align-middle animate-blink ml-0.5" />}
        {done && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 flex items-center gap-2 text-signal"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-signal animate-glowPulse" />
            <span className="text-xs">process exited with code 0</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Line({ line, full }) {
  if (line.type === "cmd") {
    return (
      <div className="flex gap-2 text-paper">
        <span className="text-signal">➜</span>
        <span>{line.text}</span>
        {!full && false}
      </div>
    );
  }
  if (line.type === "success") {
    return <div className="text-signal mt-1">{line.text}</div>;
  }
  return <div className="text-fog mb-2 pl-4">{line.text}</div>;
}
