import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CTAButtonsLight } from "@/components/CTAButtons";
import { MapPlaceholder } from "@/components/MapPlaceholder";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Big Loans for a free consultation—call, WhatsApp, or send a message. Visit our Thrissur office or reach us online.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-brand-red-900/10 bg-gradient-to-br from-brand-red-950 via-brand-red-800 to-brand-red-700 py-16 text-white lg:py-20">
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
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s talk about your loan
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">
            Share a few details and we’ll respond shortly. Prefer voice?
            Call or WhatsApp us anytime during business hours.
          </p>
          <CTAButtonsLight className="mt-8" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <ContactForm />

          <div>
            <h2 className="font-display text-xl font-bold text-brand-ink">
              Office &amp; hours
            </h2>
            <div className="mt-6 rounded-2xl border border-brand-red-900/10 bg-white p-6 shadow-md">
              <div className="flex gap-3">
                <MapPin
                  className="mt-0.5 size-5 shrink-0 text-brand-gold"
                  aria-hidden
                />
                <address className="not-italic text-sm leading-relaxed text-brand-muted">
                  <span className="font-semibold text-brand-ink">
                    {site.name} Office
                  </span>
                  <br />
                  {site.address.line1}
                  <br />
                  {site.address.city}
                  <br />
                  {site.address.country}
                </address>
              </div>
              <div className="mt-6 flex gap-3 border-t border-brand-red-900/10 pt-6">
                <Phone
                  className="mt-0.5 size-5 shrink-0 text-brand-gold"
                  aria-hidden
                />
                <div className="text-sm">
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="font-semibold text-brand-red-800 hover:text-brand-red-700"
                  >
                    {site.phone}
                  </a>
                  <p className="mt-1 text-brand-muted">{site.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-red-800">
                Location map
              </h3>
              <div className="mt-3">
                <MapPlaceholder />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
