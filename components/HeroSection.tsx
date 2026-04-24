"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CTAButtons } from "@/components/CTAButtons";
import { site } from "@/lib/site";

export function HeroSection() {
  const reduce = useReducedMotion();
  const t = (d: number, delay = 0) => ({
    duration: reduce ? 0 : d,
    delay: reduce ? 0 : delay,
  });

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-brand-red-950 via-brand-red-800 to-brand-red-700 text-white"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: "url(/hero-finance.svg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay"
        style={{
          backgroundImage: "var(--pattern-grid)",
          backgroundRepeat: "repeat",
          backgroundSize: "72px 72px",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-gold/25 blur-3xl animate-drift"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-white/6 blur-3xl animate-float-slow"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-4 top-20 h-32 w-32 opacity-30 sm:right-10 sm:top-24 sm:h-40 sm:w-40 sm:opacity-35"
        style={{
          backgroundImage: "var(--pattern-dots)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-36">
        <div className="max-w-3xl">
          <motion.p
            className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-bright sm:mb-4 sm:text-sm"
            initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.4)}
          >
            {site.name}
          </motion.p>
          <motion.h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.5, 0.05)}
          >
            Fast & Reliable Loan Solutions
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-base text-white/85 sm:mt-6 sm:text-xl"
            initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.5, 0.12)}
          >
            Personal, Business, Home & More – Approved Quickly
          </motion.p>
          <motion.div
            className="mt-8 sm:mt-10"
            initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={t(0.5, 0.2)}
          >
            <CTAButtons />
          </motion.div>
        </div>
        <motion.div
          className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={t(0.5, 0.35)}
        >
          {[
            { label: "Response time", value: "Same day*" },
            { label: "Transparent steps", value: "3-stage review" },
            { label: "Support", value: "Dedicated advisor" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm sm:px-5"
            >
              <p className="text-sm text-white/70">{stat.label}</p>
              <p className="font-display mt-1 text-2xl font-bold text-brand-gold-bright">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
        <p className="relative mt-4 text-xs text-white/60">
          *Timing depends on completeness of documents and product eligibility.
        </p>
      </div>
    </section>
  );
}
