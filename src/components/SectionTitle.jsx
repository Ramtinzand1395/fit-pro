import { motion } from "motion/react";
import clsx from "clsx";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={clsx(
        "mb-16",
        align === "center" && "text-center mx-auto max-w-2xl",
        align === "right" && "text-right",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-block text-accent text-sm font-medium tracking-widest uppercase mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-text leading-tight text-balance mb-5">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-muted text-lg leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
