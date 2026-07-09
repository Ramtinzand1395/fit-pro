import { motion } from "motion/react";
import { ArrowLeft, Clock } from "lucide-react";

export default function BlogCard({ post, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group glass rounded-3xl overflow-hidden cursor-pointer"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-accent text-xs font-medium px-3 py-1 glass rounded-full">
            {post.category}
          </span>
          <span className="text-text-dim text-xs flex items-center gap-1">
            <Clock size={12} />
            {post.readTime}
          </span>
        </div>

        <h3 className="text-lg font-bold text-text mb-2 group-hover:text-accent transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-text-dim text-xs">{post.date}</span>
          <span className="flex items-center gap-1 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            مطالعه
            <ArrowLeft size={14} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}
