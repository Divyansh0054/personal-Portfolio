const TECH = ["React", "Python", "Flask", "MongoDB", "Node.js", "AWS"];
const DURATION = 26;

export default function TechOrbit() {
  return (
    <div className="absolute inset-0 pointer-events-none hidden lg:flex items-center justify-center" aria-hidden="true">
      <div className="relative w-[460px] h-[460px] rounded-full border border-dashed border-signal/15">
        {TECH.map((tech, i) => (
          <div
            key={tech}
            className="absolute top-1/2 left-1/2 animate-orbit"
            style={{
              "--r": "230px",
              animationDuration: `${DURATION}s`,
              animationDelay: `${-i * (DURATION / TECH.length)}s`,
            }}
          >
            <span className="block -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full border border-signal/25 bg-void/70 text-fog whitespace-nowrap">
              {tech}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
