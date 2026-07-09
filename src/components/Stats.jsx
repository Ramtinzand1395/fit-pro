import { motion } from "motion/react";
import { useCounter } from "../hooks/useCounter";

function StatItem({ label, value, suffix, index }) {
  const { count, ref } = useCounter(value, 2200);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="text-center group"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-black text-accent mb-2 tabular-nums">
        {count.toLocaleString("fa-IR")}
        {suffix && <span className="text-accent/70">{suffix}</span>}
      </div>
      <div className="text-text-muted text-sm md:text-base group-hover:text-text transition-colors">
        {label}
      </div>
    </motion.div>
  );
}

export default function Stats({ items }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
      {items.map((item, i) => (
        <StatItem key={item.label} {...item} index={i} />
      ))}
    </div>
  );
}
