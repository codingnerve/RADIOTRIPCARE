import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { site } from "@/config/site";
import { serviceOptions } from "@/content/services";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/radio-devices", label: "Radio Devices" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const linkClass = "inline-flex min-h-9 items-center hover:text-white hover:underline hover:underline-offset-4";

function LinkColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-semibold text-white!">{title}</h2>
      <ul className="mt-4 text-[0.95rem]">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-navy bg-navy text-white/75">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_1.2fr] lg:pt-20">
        <div>
          <Logo tone="navy" />
          <p className="mt-5 max-w-[38ch] leading-relaxed">
            Plain-English help with car satellite radio: activation, signal, missing channels and subscription questions.
          </p>
        </div>
        <LinkColumn title="Quick Links" links={quickLinks} />
        <LinkColumn
          title="Services"
          links={serviceOptions.map((service) => ({ href: `/services/${service.slug}`, label: service.title }))}
        />
        <div>
          <h2 className="text-base font-semibold text-white!">Contact Us</h2>
          <ul className="mt-4">
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-9 items-center gap-2.5 text-lg font-semibold text-white hover:text-amber"
              >
                <Phone aria-hidden className="size-4.5 shrink-0 text-teal-soft" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className={`${linkClass} gap-2.5 text-[0.95rem] break-all`}>
                <Mail aria-hidden className="size-4.5 shrink-0 text-teal-soft" /> {site.email}
              </a>
            </li>
          </ul>
          {site.hours && <p className="mt-2 text-[0.95rem]">{site.hours}</p>}
        </div>
      </div>

      <div className="wrap pb-8 text-[0.875rem] leading-relaxed">
        <div className="border-t border-navy-line pt-8">
          <p className="max-w-[95ch]">
            RadioTripCare is an independent assistance service. We are not a satellite radio provider, and we are not
            affiliated with, authorized by or endorsed by any provider, radio manufacturer or carmaker. You can always
            contact your provider directly.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            <p>© 2026 RadioTripCare</p>
            <ul className="flex flex-wrap gap-x-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
