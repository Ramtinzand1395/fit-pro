import { motion } from "motion/react";
import clsx from "clsx";

const spanClasses = {
  large: "md:col-span-2 md:row-span-2",
  medium: "md:col-span-2",
  small: "md:col-span-1",
};

export default function Gallery({ items }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[180px]">
      {items.map((item, index) => (
        <motion.figure
          key={item.id}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ delay: index * 0.08, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          className={clsx(
            "relative rounded-2xl overflow-hidden group cursor-pointer",
            spanClasses[item.span] || spanClasses.small
          )}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-void/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

          <figcaption className="absolute bottom-0 inset-x-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-lg font-bold text-text mb-1">{item.title}</h3>
            <p className="text-text-muted text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {item.description}
            </p>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
