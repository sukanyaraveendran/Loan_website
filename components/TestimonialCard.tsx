"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";

type TestimonialCardProps = {
  quote: string;
  name: string;
  role: string;
  delay?: number;
};

export function TestimonialCard({
  quote,
  name,
  role,
  delay = 0,
}: TestimonialCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      className="relative flex h-full flex-col rounded-2xl border border-brand-red-900/10 bg-white p-6 shadow-md"
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : delay }}
    >
      <Quote
        className="absolute right-5 top-5 size-10 text-brand-gold/25"
        aria-hidden
      />
      <blockquote className="relative z-10 text-sm leading-relaxed text-brand-ink/90">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 border-t border-brand-red-900/10 pt-4">
        <p className="font-display font-semibold text-brand-ink">{name}</p>
        <p className="text-xs text-brand-muted">{role}</p>
      </figcaption>
    </motion.figure>
  );
}
