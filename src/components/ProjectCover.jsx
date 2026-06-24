export default function ProjectCover({ accent, title }) {
  return (
    <div className="relative h-40 rounded-xl overflow-hidden border border-white/10">
      <img
        src={`/projects/${accent}.png`}
        alt={title}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.nextSibling.style.display = "flex";
        }}
      />
      {/* Fallback if image missing */}
      <div className="absolute inset-0 hidden items-center justify-center bg-[#0D0D0F] border border-white/10">
        <span className="font-mono text-xs text-fog">{title}</span>
      </div>
    </div>
  );
}