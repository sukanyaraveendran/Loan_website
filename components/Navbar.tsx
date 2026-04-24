"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Logo } from "@/components/Logo";
import { buildWaLink, site } from "@/lib/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const applyWa = buildWaLink(
    "Hi Big Loans, I want to apply for a loan. Please guide me."
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-red-900/10 bg-white/95 text-brand-ink shadow-md backdrop-blur-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main"
      >
        <div className="flex flex-col leading-none">
          <Logo asLink size="md" variant="onLight" className="max-w-[70vw]" />
          <span className="mt-1 hidden text-[11px] font-medium tracking-[0.18em] text-brand-muted sm:block">
            FINANCE &amp; LOAN SERVICES
          </span>
        </div>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`text-sm font-medium transition-colors hover:text-brand-red-700 ${
                    active ? "text-brand-red-800" : "text-brand-ink/80"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={applyWa}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-xl bg-brand-red-800 px-4 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-red-700 md:inline-flex"
        >
          Apply Now
        </a>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-brand-ink hover:bg-red-50 md:hidden"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Open menu"
        >
          <Menu className="size-6" />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-50 bg-brand-red-950 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={`${site.name} navigation`}
            initial={{ opacity: reduce ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <Logo variant="onDark" size="sm" />
              <button
                type="button"
                className="rounded-lg p-2 text-white hover:bg-white/10"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <X className="size-6" />
              </button>
            </div>
            <ul className="flex flex-col gap-1 px-4 py-6">
              {navLinks.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{
                    opacity: reduce ? 1 : 0,
                    x: reduce ? 0 : -12,
                  }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: reduce ? 0 : 0.05 * i,
                    duration: reduce ? 0 : 0.3,
                  }}
                >
                  <Link
                    href={href}
                    className="block rounded-xl px-4 py-3 text-lg font-medium text-white/95 hover:bg-white/10"
                    onClick={() => setOpen(false)}
                  >
                    {label}
                  </Link>
                </motion.li>
              ))}
              <li className="mt-4">
                <a
                  href={applyWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl bg-brand-gold py-3 text-center font-semibold text-brand-red-950 hover:bg-brand-gold-bright"
                  onClick={() => setOpen(false)}
                >
                  Apply Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
