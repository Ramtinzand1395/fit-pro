import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft, Play } from "lucide-react";
import Button from "./Button";

const floatingStats = [
  { value: "۲,۵۰۰+", label: "عضو فعال" },
  { value: "۴۵+", label: "مربی حرفه‌ای" },
  { value: "۱۵", label: "سال تجربه" },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.1]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="باشگاه ورزشی حرفه‌ای"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/50 to-void" />
        <div className="absolute inset-0 bg-gradient-to-l from-void/80 via-transparent to-void/40" />
      </motion.div>

      <div className="absolute inset-0 gradient-radial pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div style={{ y, opacity }} className="container-custom relative z-10 pt-32 pb-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-text-muted text-sm">باشگاه لوکس تهران — ۱۴۰۵</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] mb-6"
          >
            <span className="block text-text">بدن قدرتمند،</span>
            <span className="block gradient-text">ذهن قدرتمند</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-text-muted text-lg md:text-xl max-w-xl leading-relaxed mb-10"
          >
            باشگاه حرفه‌ای برای ساخت بهترین نسخه خودت. تجهیزات مدرن، مربیان
            مجرب و تجربه‌ای فراتر از یک باشگاه معمولی.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button href="#pricing">
              شروع عضویت
              <ArrowLeft size={18} />
            </Button>
            <Button href="#about" variant="secondary">
              <Play size={16} className="text-accent" />
              تماشای ویدیو
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-20 left-8 hidden xl:flex flex-col gap-4"
        >
          {floatingStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.15 }}
              whileHover={{ scale: 1.05, x: -5 }}
              className="glass-strong px-6 py-4 rounded-2xl min-w-[160px]"
            >
              <div className="text-2xl font-black text-accent">{stat.value}</div>
              <div className="text-text-muted text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-text-dim text-xs tracking-widest">اسکرول کنید</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border border-border rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-accent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
