import { motion } from "framer-motion";

export default function SectionHeading({ kicker, title, description, align = "left" }) {
  const isCenter = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-12 ${isCenter ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}
    >
      <span className="kicker">{kicker}</span>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 mb-3 tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-fog text-base leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
