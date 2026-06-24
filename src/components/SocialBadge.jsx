export default function SocialBadge({ href, label, size = "md" }) {
  const dims = size === "sm" ? "w-8 h-8 text-[10px]" : "w-9 h-9 text-[11px]";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${dims} grid place-items-center rounded-lg border border-white/10 font-mono font-medium text-fog hover:text-signal hover:border-signal/40 transition-colors`}
    >
      {label}
    </a>
  );
}
