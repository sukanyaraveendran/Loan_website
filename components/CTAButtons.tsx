"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { buildWaLink, site, waLink } from "@/lib/site";

const baseBtn =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base";

const iconCls = "size-4 shrink-0 opacity-95";

export function CTAButtons({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const item = {
    initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
  };
  const dur = reduce ? 0 : 0.45;
  const applyWa = buildWaLink(
    "Hi Big Loans, I want to apply for a loan. Please guide me."
  );

  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${className}`}
    >
      <motion.div
        {...item}
        transition={{ duration: dur, delay: reduce ? 0 : 0.15 }}
      >
        <a
          href={applyWa}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} w-full sm:w-auto bg-brand-gold-bright text-brand-red-950 shadow-lg shadow-black/15 ring-1 ring-brand-gold/30 hover:-translate-y-0.5 hover:bg-brand-gold hover:shadow-xl focus-visible:outline-brand-gold-bright`}
        >
          Apply Now
        </a>
      </motion.div>
      <motion.div
        {...item}
        transition={{ duration: dur, delay: reduce ? 0 : 0.25 }}
      >
        <a
          href={`tel:${site.phoneTel}`}
          className={`${baseBtn} w-full sm:w-auto border border-white/25 bg-white/10 text-white shadow-md shadow-black/10 ring-1 ring-white/10 backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/15 hover:border-white/35 hover:shadow-lg focus-visible:outline-white`}
        >
          <Phone className={iconCls} aria-hidden />
          Call Now
        </a>
      </motion.div>
      <motion.div
        {...item}
        transition={{ duration: dur, delay: reduce ? 0 : 0.35 }}
      >
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseBtn} w-full sm:w-auto bg-[#25D366] text-white shadow-lg shadow-black/15 ring-1 ring-white/10 hover:-translate-y-0.5 hover:bg-[#1EBE5A] hover:shadow-xl focus-visible:outline-[#25D366]`}
        >
          <MessageCircle className={iconCls} aria-hidden />
          WhatsApp Us
        </a>
      </motion.div>
    </div>
  );
}

export function CTAButtonsLight({ className = "" }: { className?: string }) {
  const applyWa = buildWaLink(
    "Hi Big Loans, I want to apply for a loan. Please guide me."
  );

  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center ${className}`}
    >
      <a
        href={applyWa}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseBtn} bg-brand-red-800 text-white shadow-md shadow-black/10 ring-1 ring-black/5 hover:-translate-y-0.5 hover:bg-brand-red-700 hover:shadow-lg focus-visible:outline-brand-gold-bright`}
      >
        Apply Now
      </a>
      <a
        href={`tel:${site.phoneTel}`}
        className={`${baseBtn} border border-brand-red-900/15 bg-white text-brand-red-800 shadow-sm ring-1 ring-black/5 hover:-translate-y-0.5 hover:border-brand-red-800/30 hover:shadow-md focus-visible:outline-brand-red-700`}
      >
        <Phone className={iconCls} aria-hidden />
        Call Now
      </a>
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseBtn} bg-[#25D366] text-white shadow-md shadow-black/10 ring-1 ring-black/5 hover:-translate-y-0.5 hover:bg-[#1EBE5A] hover:shadow-lg focus-visible:outline-[#25D366]`}
      >
        <MessageCircle className={iconCls} aria-hidden />
        WhatsApp Us
      </a>
    </div>
  );
}
