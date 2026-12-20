import Image from "next/image";
import { Clock, Mail, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { TextLink } from "@/components/ui/text-link";
import { site } from "@/config/site";
import { photos } from "@/content/images";
import { serviceOptions } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Call, email or send RadioTripCare a request about your car satellite radio. Tell us what the screen says and we will help you find the next step.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="wrap pt-6 pb-20 lg:pt-8 lg:pb-28">
        <Breadcrumbs crumbs={[{ label: "Contact Us", href: "/contact" }]} />
        <div className="grid gap-x-16 gap-y-12 pt-8 lg:grid-cols-[1fr_1.15fr] lg:pt-12">
          <div>
            <h1 className="display-1 enter">What is your radio doing?</h1>
            <p className="enter mt-6 max-w-[44ch] text-lg leading-relaxed text-slate [--delay:120ms]">
              Call, email or fill in the form. If you can, note the exact words on the screen before you start.
            </p>
            <ul className="mt-9 divide-y divide-line border-y border-line">
              <li>
                <a href={site.phoneHref} className="group flex items-center gap-5 py-5">
                  <Phone aria-hidden className="size-6 text-teal" strokeWidth={1.75} />
                  <span>
                    <span className="block text-[0.9rem] text-slate">Call us</span>
                    <span className="block text-xl font-semibold text-navy group-hover:text-blue">{site.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="group flex items-center gap-5 py-5">
                  <Mail aria-hidden className="size-6 shrink-0 text-teal" strokeWidth={1.75} />
                  <span>
                    <span className="block text-[0.9rem] text-slate">Email us</span>
                    <span className="block text-xl font-semibold break-all text-navy group-hover:text-blue">{site.email}</span>
                  </span>
                </a>
              </li>
              {site.hours && (
                <li className="flex items-center gap-5 py-5">
                  <Clock aria-hidden className="size-6 text-teal" strokeWidth={1.75} />
                  <span>
                    <span className="block text-[0.9rem] text-slate">Support hours</span>
                    <span className="block text-xl font-semibold text-navy">{site.hours}</span>
                  </span>
                </li>
              )}
            </ul>
          </div>
          <div className="enter [--delay:200ms]">
            <EnquiryForm services={serviceOptions} />
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="wrap grid items-center gap-x-16 gap-y-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="relative aspect-3/2 overflow-hidden rounded-(--radius-panel)">
            <Image
              src={photos.supportDesk.src}
              alt={photos.supportDesk.alt}
              fill
              sizes="(min-width: 1024px) 580px, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="display-2 max-w-[14ch]">Need to change or cancel a plan?</h2>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-slate-deep">
              Only your satellite radio provider can do that, and you can contact them directly at any time. If you would like
              to understand your options first, we are glad to help.
            </p>
            <TextLink href="/services/subscription-help" className="mt-5">
              Read the subscription guide
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
