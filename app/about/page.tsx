import type { Metadata } from "next";
import {
  Award,
  Building2,
  HeartHandshake,
  Target,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Big Loans—our mission, vision, and how we’re building a modern, transparent lending experience.",
};

const trustPoints = [
  {
    title: "Regulatory rigor",
    body: "We maintain compliant processes and partner only with vetted capital sources.",
    icon: Award,
  },
  {
    title: "People-first advice",
    body: "Advice is centered on clarity and outcomes—not sales quotas.",
    icon: HeartHandshake,
  },
  {
    title: "National reach, local care",
    body: "A modern digital experience designed to fit your timeline and needs.",
    icon: Building2,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-brand-red-900/10 bg-gradient-to-br from-brand-red-950 via-brand-red-800 to-brand-red-700 py-16 text-white lg:py-24">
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
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-gold/20 blur-3xl animate-drift"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/6 blur-3xl animate-float-slow"
          aria-hidden
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold-bright">
            About Big Loans
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            A modern lender with classic values
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85">
            We’re a newly launched lending brand built for borrowers who value
            speed, clarity, and a human point of contact from start to finish.
          </p>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        aria-labelledby="intro-heading"
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="intro-heading" className="font-display text-3xl font-bold text-brand-ink">
              Who we are
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              Big Loans is a modern financing partner connecting borrowers to
              the right product at the right time. We combine smart digital
              verification with real underwriting reviews—so decisions are
              faster, clearer, and easier to follow.
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              Whether you’re starting with a personal loan or planning a home
              purchase, you’ll get a dedicated advisor who explains terms,
              documents, and timelines in plain language.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-red-900/10 bg-white p-8 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-red-800 text-brand-gold-bright">
                <Target className="size-6" aria-hidden />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-ink">
                  Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Deliver clear, responsible financing by combining technology,
                  education, and empathetic service—so borrowers can make
                  confident decisions without surprises.
                </p>
              </div>
            </div>
            <div className="mt-8 flex items-start gap-4 border-t border-brand-red-900/10 pt-8">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold-bright text-brand-red-950">
                <Users className="size-6" aria-hidden />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-brand-ink">
                  Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Earn trust as we grow by delivering predictable experiences,
                  ethical guidance, and transparent pricing—one borrower at a
                  time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-t border-brand-red-900/10 bg-white py-16 lg:py-20"
        aria-labelledby="trust-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Trust"
            id="trust-heading"
            title="Why customers trust Big Loans"
            description="Our reputation is built on follow-through—documentation you can understand, timelines you can plan around, and responsive support."
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {trustPoints.map(({ title, body, icon: Icon }) => (
              <li
                key={title}
                className="rounded-2xl border border-brand-red-900/10 bg-red-50/50 p-6"
              >
                <Icon
                  className="size-10 text-brand-red-800"
                  aria-hidden
                />
                <h3 className="font-display mt-4 text-lg font-semibold text-brand-ink">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
