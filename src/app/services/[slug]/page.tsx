import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, X } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { FaqList } from "@/components/sections/faq-list";
import { CallButton } from "@/components/ui/call-button";
import { JsonLd } from "@/components/ui/json-ld";
import { ServiceIcon } from "@/components/ui/service-icon";
import { site } from "@/config/site";
import { getService, serviceOptions, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

// Fully static: known slugs are prerendered and an unknown one returns a real 404 status.
// Navigating here waits for that small static file, so instant validation is off.
export const ensureStatic = "navigation";
export const instant = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

const sectionTitle = "display-2 text-[clamp(1.8rem,3vw,2.5rem)]!";

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const others = services.filter((other) => other.slug !== service.slug);

  return (
    <>
      <section className="wrap pt-6 pb-12 lg:pt-8 lg:pb-16">
        <Breadcrumbs
          crumbs={[
            { label: "Services", href: "/services" },
            { label: service.title, href: `/services/${service.slug}` },
          ]}
        />
        <div className="grid items-end gap-x-16 gap-y-6 pt-8 lg:grid-cols-[1.4fr_1fr] lg:pt-12">
          <h1 className="display-1 enter max-w-[16ch] text-[clamp(2.4rem,5vw,4.4rem)]!">{service.headline}</h1>
          <p className="enter max-w-[52ch] text-lg leading-relaxed text-slate [--delay:120ms]">{service.intro}</p>
        </div>
      </section>

      <div className="wrap grid items-start gap-x-14 gap-y-16 pb-24 lg:grid-cols-[1.35fr_1fr] lg:pb-32 xl:gap-x-20">
        <div className="space-y-16">
          <div className="relative aspect-16/10 overflow-hidden rounded-(--radius-panel) bg-navy">
            <Image
              src={service.photo.src}
              alt={service.photo.alt}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 680px, 92vw"
              className="object-cover"
            />
          </div>

          <section>
            <h2 className={sectionTitle}>What we can help with</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {service.helpWith.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-lg text-ink">
                  <Check aria-hidden className="mt-1.5 size-4.5 shrink-0 text-teal" strokeWidth={2.5} /> {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={sectionTitle}>Try these first</h2>
            <ol className="mt-7 space-y-7">
              {service.tryFirst.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-x-5">
                  <span className="grid size-11 place-items-center rounded-md bg-navy font-display text-lg font-bold text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="pt-1.5 text-xl font-bold tracking-[-0.015em]">{step.title}</h3>
                    <p className="mt-2 max-w-[60ch] leading-relaxed text-slate">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid overflow-hidden rounded-(--radius-panel) border border-line md:grid-cols-2">
            <div className="p-7 lg:p-9">
              <h2 className="display-3">What happens next</h2>
              <ol className="mt-5 list-decimal space-y-3.5 pl-5 leading-relaxed text-ink marker:font-bold marker:text-blue">
                {service.next.map((item) => (
                  <li key={item} className="pl-1.5">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-mist p-7 lg:p-9">
              <h2 className="display-3">What we cannot do</h2>
              <ul className="mt-5 space-y-3.5 leading-relaxed text-ink">
                {service.cannot.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X aria-hidden className="mt-1 size-4.5 shrink-0 text-slate-deep" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <aside aria-label="Contact RadioTripCare" className="space-y-8">
          <div className="on-navy rounded-(--radius-panel) bg-navy p-7 text-white/85">
            <h2 className="display-3 text-white!">Prefer to talk?</h2>
            <p className="mt-2 leading-relaxed">
              If you can, call from the parked car with the radio on, so we can go through it together.
            </p>
            <CallButton className="mt-5 w-full" />
          </div>
          <div>
            <h2 className="display-3 mb-4">Or send us the details</h2>
            <EnquiryForm services={serviceOptions} defaultTopic={service.slug} />
          </div>
        </aside>
      </div>

      <section className="section bg-mist">
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 className="display-2 mb-8">Good questions</h2>
            <FaqList faqs={service.faqs} />
          </div>
          <nav aria-label="Other guides">
            <h2 className="display-3 lg:mt-3">Other guides</h2>
            <ul className="mt-4">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/services/${other.slug}`}
                    className="flex min-h-12 items-center gap-3 font-medium text-navy hover:text-blue hover:underline hover:underline-offset-4"
                  >
                    <ServiceIcon name={other.icon} className="size-5 text-teal" /> {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <JsonLd
        data={{
          "@type": "Service",
          name: service.title,
          description: service.metaDescription,
          url: `${site.url}/services/${service.slug}`,
          areaServed: "US",
          provider: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </>
  );
}
