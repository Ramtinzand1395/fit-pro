import { motion } from "motion/react";
import { Check, Crown } from "lucide-react";
import clsx from "clsx";
import Button from "./Button";

export default function PricingCard({ plan, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={clsx(
        "relative rounded-3xl p-8 flex flex-col h-full transition-all duration-500",
        plan.highlighted
          ? "glass-strong border-accent/30 shadow-[0_0_60px_var(--color-accent-glow)] scale-[1.02] lg:scale-105"
          : "glass hover:border-border-hover"
      )}
    >
      {plan.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 gradient-accent px-4 py-1.5 rounded-full text-void text-xs font-bold">
          <Crown size={14} />
          محبوب‌ترین
        </div>
      )}

      <div className="mb-6">
        <span className="text-text-dim text-xs tracking-widest uppercase">
          {plan.nameEn}
        </span>
        <h3 className="text-2xl font-black text-text mt-1">{plan.name}</h3>
        <p className="text-text-muted text-sm mt-2">{plan.description}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-text">{plan.price}</span>
          <span className="text-text-muted text-sm">تومان</span>
        </div>
        <span className="text-text-dim text-xs">/{plan.period}</span>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check
              size={16}
              className={clsx(
                "shrink-0 mt-0.5",
                plan.highlighted ? "text-accent" : "text-text-dim"
              )}
            />
            <span className="text-text-muted">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        href="#contact"
        variant={plan.highlighted ? "primary" : "secondary"}
        className="w-full justify-center"
      >
        {plan.cta}
      </Button>
    </motion.article>
  );
}
