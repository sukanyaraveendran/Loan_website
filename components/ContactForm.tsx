"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send } from "lucide-react";
import { site, buildWaLink } from "@/lib/site";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const reduce = useReducedMotion();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const message = String(form.get("message") || "").trim();

    const text =
      `Hi ${site.name}, I want to apply for a loan.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Message: ${message}`;

    window.open(buildWaLink(text), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-brand-red-900/10 bg-white p-6 shadow-lg sm:p-8"
      initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.4 }}
      noValidate
    >
      <h2 className="font-display text-xl font-bold text-brand-ink">
        Send a message
      </h2>
      <p className="mt-1 text-sm text-brand-muted">
        We typically reply within one business day.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label htmlFor="contact-name" className="sr-only">
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Full name"
            className="w-full rounded-xl border border-brand-red-900/15 bg-stone-50 px-4 py-3 text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-red-700 focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="sr-only">
            Phone number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Phone number"
            className="w-full rounded-xl border border-brand-red-900/15 bg-stone-50 px-4 py-3 text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-red-700 focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="sr-only">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            placeholder="How can we help?"
            className="w-full resize-y rounded-xl border border-brand-red-900/15 bg-stone-50 px-4 py-3 text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-red-700 focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red-800 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-bright sm:w-auto sm:px-8"
      >
        <Send className="size-4" aria-hidden />
        Submit inquiry
      </button>

      {submitted && (
        <p
          className="mt-4 text-sm font-medium text-emerald-700"
          role="status"
        >
          WhatsApp has been opened with your details. If it didn&apos;t open,
          please allow pop-ups and try again.
        </p>
      )}
    </motion.form>
  );
}
