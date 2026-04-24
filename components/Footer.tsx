import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-brand-red-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo variant="onDark" size="lg" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              {site.description} We combine technology with human expertise to
              deliver approvals you can count on.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-gold-bright">
              Quick links
            </h2>
            <ul className="mt-4 space-y-2">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 hover:text-brand-gold-bright"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-gold-bright">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex gap-2">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-brand-gold-bright"
                  aria-hidden
                />
                <a
                  href={`tel:${site.phoneTel}`}
                  className="hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-brand-gold-bright"
                  aria-hidden
                />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex gap-2">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand-gold-bright"
                  aria-hidden
                />
                <span className="min-w-0">
                  {site.address.line1}
                  <br />
                  {site.address.city}
                </span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-white/55">{site.hours}</p>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/50">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
