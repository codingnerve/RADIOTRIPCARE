"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { ServiceIcon } from "@/components/ui/service-icon";
import { site } from "@/config/site";
import type { ServiceOption } from "@/content/services";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/radio-devices", label: "Radio Devices" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact Us" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ services }: { services: ServiceOption[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  const closeAll = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAll();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) closeAll();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, servicesOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && setMenuOpen(false);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link href="/" onClick={closeAll} aria-label="RadioTripCare home" className="flex shrink-0">
          <Logo eager />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              const linkClass = cn(
                "relative inline-flex h-20 items-center px-2.5 text-[0.95rem] font-medium whitespace-nowrap transition-colors hover:text-blue",
                active
                  ? "text-navy after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:bg-blue"
                  : "text-slate-deep",
              );
              if (link.href !== "/services") {
                return (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={active ? "page" : undefined} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li
                  key={link.href}
                  className="relative flex items-center"
                  onPointerEnter={(event) => event.pointerType === "mouse" && setServicesOpen(true)}
                  onPointerLeave={(event) => event.pointerType === "mouse" && setServicesOpen(false)}
                  onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    onClick={closeAll}
                    aria-current={active ? "page" : undefined}
                    className={cn(linkClass, "pr-1")}
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    aria-label="Show services"
                    onClick={() => setServicesOpen((open) => !open)}
                    className="grid size-8 cursor-pointer place-items-center rounded-full text-slate-deep hover:bg-mist hover:text-navy"
                  >
                    <ChevronDown
                      aria-hidden
                      className={cn("size-4 transition-transform duration-200", servicesOpen && "rotate-180")}
                    />
                  </button>
                  <div
                    id="services-menu"
                    className={cn(
                      "absolute top-full -left-6 w-[34rem] pt-1 transition duration-200 ease-(--ease-settle)",
                      servicesOpen ? "visible opacity-100" : "invisible -translate-y-1.5 opacity-0",
                    )}
                  >
                    <div className="overflow-hidden rounded-(--radius-panel) border border-line bg-white shadow-(--shadow-panel)">
                      <ul className="grid grid-cols-2 gap-1 p-3">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              onClick={closeAll}
                              className="flex items-center gap-3 rounded-(--radius-control) px-3 py-3 text-[0.95rem] font-medium text-navy transition-colors hover:bg-mist hover:text-blue"
                            >
                              <ServiceIcon name={service.icon} className="size-5 shrink-0 text-teal" />
                              {service.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="border-t border-line bg-mist px-6 py-3.5 text-[0.9rem] text-slate-deep">
                        Not sure what is wrong?{" "}
                        <Link
                          href="/contact"
                          onClick={closeAll}
                          className="font-semibold text-blue underline underline-offset-4"
                        >
                          Tell us what you see
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <ButtonLink href={site.phoneHref} size="compact">
            <Phone aria-hidden className="size-4" />
            <span className="max-sm:sr-only">
              Call <span className="max-xl:hidden">{site.phone}</span>
              <span className="xl:hidden">Us</span>
            </span>
          </ButtonLink>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 cursor-pointer place-items-center rounded-(--radius-control) border border-line text-navy lg:hidden"
          >
            {menuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-white transition duration-200 lg:hidden",
          menuOpen ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col pt-3 pb-28">
          <ul className="divide-y divide-line">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeAll}
                  aria-current={isActive(pathname, link.href) ? "page" : undefined}
                  className="flex min-h-14 items-center py-3 font-display text-xl font-bold tracking-[-0.02em] text-navy aria-[current=page]:text-blue"
                >
                  {link.label}
                </Link>
                {link.href === "/services" && (
                  <ul className="pb-4">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          onClick={closeAll}
                          className="flex min-h-11 items-center gap-3 text-slate-deep"
                        >
                          <ServiceIcon name={service.icon} className="size-[1.15rem] shrink-0 text-teal" />
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <ButtonLink href={site.phoneHref}>
              <Phone aria-hidden className="size-4" /> Call {site.phone}
            </ButtonLink>
            <ButtonLink href={site.emailHref} variant="outline">
              Email us
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
