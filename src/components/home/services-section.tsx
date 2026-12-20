import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/service-icon";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

export function ServicesSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 className="display-2 max-w-[18ch]">Four ways we help with satellite radio</h2>
          <p className="max-w-[46ch] text-lg leading-relaxed text-slate">
            Each guide starts with checks you can try yourself, and says clearly what we can and cannot do.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-14">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className={cn(
                "reveal group relative flex flex-col overflow-hidden rounded-(--radius-panel) border border-line bg-white transition-shadow duration-300 hover:shadow-(--shadow-panel) xl:flex-row",
                index % 4 > 1 && "xl:flex-row-reverse",
              )}
            >
              <div className="relative aspect-21/9 overflow-hidden xl:aspect-auto xl:w-[42%]">
                <Image
                  src={service.photo.src}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 260px, (min-width: 768px) 46vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-(--ease-settle) group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <ServiceIcon name={service.icon} className="size-7 text-blue" />
                <h3 className="display-3 mt-5">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{service.summary}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 font-semibold text-blue after:absolute after:inset-0 after:rounded-(--radius-panel)"
                >
                  Read the guide<span className="sr-only">: {service.title}</span>
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
