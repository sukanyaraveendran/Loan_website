import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Loan Services",
  description:
    "Explore personal, business, home, vehicle, and education loans from Big Loans—clear terms, a simple process, and helpful support.",
};

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-brand-red-900/10 bg-gradient-to-br from-brand-red-950 via-brand-red-800 to-brand-red-700 py-16 text-white lg:py-20">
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
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-gold/20 blur-3xl animate-drift"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/6 blur-3xl animate-float-slow"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute right-10 top-20 h-44 w-44 opacity-35"
          style={{
            backgroundImage: "var(--pattern-dots)",
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain",
          }}
          aria-hidden
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            id="services-intro"
            title="Every loan type, one trusted partner"
            description="Choose the product that fits your situation. Each program includes transparent pricing, flexible terms where available, and clear guidance in plain language."
            light
          />
        </div>
      </section>

      <section
        className="bg-gradient-to-b from-white via-white to-red-50/50"
        aria-labelledby="services-intro"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.title} {...s} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
