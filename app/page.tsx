import Link from "next/link";
import {
  Headphones,
  ListChecks,
  Percent,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services-data";

const previewServices = services.slice(0, 4);

const whyItems = [
  {
    title: "Trusted & transparent",
    body: "Licensed advisors, clear disclosures, and no surprise fees in the fine print.",
    icon: ShieldCheck,
  },
  {
    title: "Fast approvals",
    body: "Streamlined applications and same-day decisions on many products.",
    icon: Zap,
  },
  {
    title: "Competitive rates",
    body: "We shop multiple programs so you get a payment that fits your budget.",
    icon: Percent,
  },
  {
    title: "Human support",
    body: "Personal support by phone, WhatsApp, and email—whenever you need clarity.",
    icon: Headphones,
  },
];

const steps = [
  {
    title: "Tell us what you need",
    body: "Share the amount, purpose, and timeline. We’ll recommend the best-fit options.",
    icon: ListChecks,
  },
  {
    title: "Get a clear offer",
    body: "Transparent rates and terms with a dedicated advisor to guide your documents.",
    icon: Sparkles,
  },
  {
    title: "Fund fast",
    body: "Many products support same-day decisions and rapid disbursement after verification.",
    icon: PhoneCall,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section
        className="bg-gradient-to-b from-white via-white to-red-50/50"
        aria-labelledby="services-preview-heading"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="What we offer"
            id="services-preview-heading"
            title="Loan services built around your goals"
            description="From personal milestones to business growth, we structure financing that matches how you actually borrow."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {previewServices.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 0.06} />
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/services"
              className="text-sm font-semibold text-brand-red-800 underline decoration-brand-gold/60 underline-offset-4 hover:text-brand-red-700"
            >
              View all loan types
            </Link>
          </p>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-gradient-to-b from-brand-red-950 to-brand-red-800 py-16 text-white lg:py-24"
        aria-labelledby="why-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,185,35,0.22),transparent_55%)]"
          aria-hidden
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Big Loans"
            id="why-heading"
            title="Why borrowers choose us"
            description="We combine rigorous underwriting with a concierge experience—so you move forward with confidence."
            light
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyItems.map(({ title, body, icon: Icon }) => (
              <li
                key={title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_12px_35px_rgba(0,0,0,0.20)] backdrop-blur-sm"
              >
                <Icon
                  className="size-10 text-brand-gold-bright"
                  aria-hidden
                />
                <h3 className="font-display mt-4 text-lg font-semibold">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        aria-labelledby="how-it-works-heading"
      >
        <SectionHeading
          eyebrow="Process"
          id="how-it-works-heading"
          title="A simpler way to get funded"
          description="Modern tools for speed, plus clear guidance—so you always know the next step."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ title, body, icon: Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-brand-red-900/10 bg-white p-6 shadow-md"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-brand-red-800">
                <Icon className="size-6" aria-hidden />
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-brand-ink">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                {body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl border border-brand-red-900/10 bg-gradient-to-br from-white to-amber-50/40 p-8 shadow-md">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Ready when you are
              </p>
              <p className="font-display mt-2 text-2xl font-bold text-brand-ink">
                Get a quick consultation today
              </p>
              <p className="mt-2 text-sm text-brand-muted">
                We’ll review options and explain terms in plain language.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-brand-red-800 px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-brand-red-700"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
