import { motion } from "motion/react";
import clsx from "clsx";

const variants = {
  primary: "gradient-accent text-void font-bold hover:shadow-[0_0_40px_var(--color-accent-glow)]",
  secondary: "glass text-text hover:border-accent/50 hover:text-accent",
  ghost: "text-text-muted hover:text-accent border border-transparent hover:border-border",
  outline: "border border-accent/60 text-accent hover:bg-accent/10",
};

export default function Button({
  children,
  variant = "primary",
  className,
  href,
  onClick,
  ...props
}) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm tracking-wide transition-all duration-300 cursor-pointer",
    variants[variant],
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
