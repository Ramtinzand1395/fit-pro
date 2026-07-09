import { motion } from "motion/react";
import { Send } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function TrainerCard({ trainer, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="group relative rounded-3xl overflow-hidden"
    >
      <div className="aspect-[3/4] relative">
        <img
          src={trainer.image}
          alt={trainer.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="glass-strong rounded-2xl p-5 transition-all duration-500 group-hover:-translate-y-2">
            <h3 className="text-xl font-black text-text mb-1">{trainer.name}</h3>
            <p className="text-accent text-sm font-medium mb-3">{trainer.specialty}</p>

            <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-500">
              <p className="text-text-muted text-sm mb-3">
                {trainer.experience} تجربه حرفه‌ای
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {trainer.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="text-xs px-2.5 py-1 glass rounded-full text-text-dim"
                  >
                    {cert}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={trainer.social.instagram}
                  className="w-9 h-9 glass rounded-full flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
                  aria-label="اینستاگرام"
                >
                  <FaInstagram size={16} />
                </a>
                <a
                  href={trainer.social.telegram}
                  className="w-9 h-9 glass rounded-full flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/50 transition-colors"
                  aria-label="تلگرام"
                >
                  <Send size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
