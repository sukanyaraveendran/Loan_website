"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site, waLink } from "@/lib/site";

function PhoneHandsetIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
    </svg>
  );
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.14 6.44 2.14 11.9c0 1.74.45 3.44 1.3 4.95L2 22l5.25-1.37c1.45.79 3.07 1.21 4.79 1.21h.01c5.46 0 9.9-4.44 9.9-9.9C21.95 6.44 17.5 2 12.04 2zm5.8 14.23c-.24.68-1.18 1.26-1.93 1.42-.51.11-1.17.2-3.37-.72-2.82-1.17-4.64-4.06-4.78-4.25-.13-.19-1.15-1.53-1.15-2.92s.72-2.07.98-2.36c.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.66.5.24.58.82 2.03.89 2.18.07.15.12.33.02.52-.1.19-.15.33-.3.5-.15.17-.31.38-.44.5-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.13.63-.08.17-.2.72-.84.91-1.13.19-.29.39-.24.66-.14.27.1 1.73.82 2.02.96.29.15.48.22.55.34.07.12.07.71-.17 1.39z" />
    </svg>
  );
}

export function FloatingActions() {
  const reduce = useReducedMotion();

  const btn =
    "flex size-14 items-center justify-center rounded-full shadow-lg ring-1 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <div
      className="fixed bottom-6 right-4 z-40 flex flex-col gap-4 sm:bottom-8 sm:right-6"
      role="region"
      aria-label="Quick contact"
    >
      <motion.a
        href={`tel:${site.phoneTel}`}
        className={`${btn} bg-brand-gold-bright text-brand-red-950 ring-brand-red-900/15 hover:bg-brand-gold focus-visible:outline-brand-red-700`}
        aria-label={`Call ${site.name} at ${site.phone}`}
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 22,
          duration: reduce ? 0 : undefined,
          repeat: reduce ? 0 : Infinity,
          repeatType: "mirror",
          repeatDelay: 1.2,
        }}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.98 }}
      >
        <PhoneHandsetIcon className="size-6" />
      </motion.a>
      <motion.a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} bg-[#25D366] text-white ring-black/10 hover:bg-[#1EBE5A] focus-visible:outline-[#25D366]`}
        aria-label="Chat on WhatsApp"
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 320,
          damping: 22,
          delay: reduce ? 0 : 0.06,
          duration: reduce ? 0 : undefined,
          repeat: reduce ? 0 : Infinity,
          repeatType: "mirror",
          repeatDelay: 1.2,
        }}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.98 }}
      >
        <WhatsAppIcon className="size-7" />
      </motion.a>
    </div>
  );
}
