import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="glass-strong rounded-3xl p-8 h-full flex flex-col">
      <Quote size={32} className="text-accent/30 mb-6" />

      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={16} className="text-accent fill-accent" />
        ))}
      </div>

      <p className="text-text-muted leading-relaxed flex-1 mb-8 text-lg">
        «{testimonial.comment}»
      </p>

      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-accent/20"
        />
        <div>
          <div className="font-bold text-text">{testimonial.name}</div>
          <div className="text-text-dim text-sm">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}
