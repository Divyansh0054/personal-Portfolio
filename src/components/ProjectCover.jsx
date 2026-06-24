import { ShieldCheck, FileSearch, Lock, Building2, CloudCog, Layers } from "lucide-react";

const ICONS = {
  fraud: ShieldCheck,
  nlp: FileSearch,
  iot: Lock,
  hostel: Building2,
  aws: CloudCog,
  next: Layers,
};

export default function ProjectCover({ accent }) {
  const Icon = ICONS[accent] || Layers;

  return (
    <div className="relative h-40 rounded-xl overflow-hidden border border-white/10 bg-[#0D0D0F]">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-signal/15 blur-3xl" />
      <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-ember/10 blur-3xl" />
      <div className="absolute inset-0 grid place-items-center">
        <Icon size={36} strokeWidth={1.4} className="text-signal/70" />
      </div>
    </div>
  );
}
