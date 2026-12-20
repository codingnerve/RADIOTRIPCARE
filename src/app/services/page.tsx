import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Satellite Radio Services",
  description:
    "Independent help with car satellite radio activation, signal and reception, missing channels and subscription questions.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Help for the radio in your car"
        lede="Pick the guide closest to your problem. Each one has checks you can try today and an honest list of what only your provider can do."
        crumbs={[{ label: "Services", href: "/services" }]}
      />
      <div className="wrap pb-24 lg:pb-32">
        {services.map((service, index) => (
          <section
            key={service.slug}
            className="reveal grid items-center gap-x-16 gap-y-8 border-t border-line py-12 lg:grid-cols-2 lg:py-16"
          >
            <div className={cn("relative aspect-3/2 overflow-hidden rounded-(--radius-panel)", index % 2 === 1 && "lg:order-2")}>
              <Image
                src={service.photo.src}
                alt={service.photo.alt}
                fill
                preload={index === 0}
                placeholder="blur"
                sizes="(min-width: 1024px) 580px, 92vw"
                className="object-cover"
              />
            </div>
            <div>
              <ServiceIcon name={service.icon} className="size-8 text-blue" />
              <h2 className="mt-5 text-[2rem] leading-[1.1] font-bold tracking-[-0.028em] lg:text-[2.5rem]">{service.title}</h2>
              <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-slate">{service.summary}</p>
              <ul className="mt-5 grid gap-1.5 leading-relaxed text-ink">
                {service.helpWith.slice(0, 3).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal" />
                    {item}
                  </li>
                ))}
              </ul>
              <ButtonLink href={`/services/${service.slug}`} variant="outline" className="mt-7">
                Read the guide<span className="sr-only">: {service.title}</span>
              </ButtonLink>
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
