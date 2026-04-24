"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Car,
  GraduationCap,
  Home,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconId } from "@/lib/services-data";
import { buildWaLink } from "@/lib/site";

const serviceIcons: Record<ServiceIconId, LucideIcon> = {
  personal: UserRound,
  business: Briefcase,
  home: Home,
  vehicle: Car,
  education: GraduationCap,
};

type ServiceCardProps = {
  title: string;
  description: string;
  benefits: string[];
  icon: ServiceIconId;
  delay?: number;
};

export function ServiceCard({
  title,
  description,
  benefits,
  icon,
  delay = 0,
}: ServiceCardProps) {
  const Icon = serviceIcons[icon];
  const reduce = useReducedMotion();
  const applyWa = buildWaLink(
    `Hi Big Loans, I want to apply for a ${title}. Please guide me.`
  );

  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-red-900/10 bg-white p-6 shadow-md shadow-brand-red-950/5 transition-all hover:-translate-y-1 hover:border-brand-red-800/25 hover:shadow-xl"
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : delay }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent"
        aria-hidden
      />
      <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-red-800 to-brand-red-950 text-brand-gold-bright shadow-lg">
        <Icon className="size-6" aria-hidden />
      </div>
      <h3 className="font-display mt-5 text-xl font-bold text-brand-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
        {description}
      </p>
      <ul className="mt-4 flex-1 space-y-2 text-sm text-brand-ink/90">
        {benefits.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-gold" />
            {b}
          </li>
        ))}
      </ul>
      <a
        href={applyWa}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red-800 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-red-700 hover:shadow-lg sm:w-auto sm:self-start sm:px-6"
      >
        Apply now
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </a>
    </motion.article>
  );
}
