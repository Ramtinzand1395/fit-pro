import { motion } from "motion/react";
import { Clock, ArrowLeft, Dumbbell, Flame, Zap, Star, Target } from "lucide-react";

const iconMap = {
  dumbbell: Dumbbell,
  flame: Flame,
  zap: Zap,
  star: Star,
  target: Target,
};

export default function ProgramCard({ program, index = 0 }) {
  const Icon = iconMap[program.icon] || Dumbbell;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      className="group relative rounded-3xl overflow-hidden cursor-pointer"
    >
      <div className="aspect-[3/4] relative">
        <img
          src={program.image}
          alt={program.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-transparent" />
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500" />
      </div>

      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="glass-strong rounded-2xl p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex items-start justify-between mb-3">
            <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center">
              <Icon size={18} className="text-void" />
            </div>
            <span className="text-accent text-xs font-medium px-3 py-1 glass rounded-full">
              {program.level}
            </span>
          </div>

          <h3 className="text-xl font-black text-text mb-2">{program.title}</h3>
          <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
            {program.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-text-dim text-xs">
              <Clock size={14} />
              {program.duration}
            </div>
            <motion.span
              className="flex items-center gap-1 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity"
              whileHover={{ x: -4 }}
            >
              جزئیات
              <ArrowLeft size={14} />
            </motion.span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
