import { Mail, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { site } from "@/config/site";
import { serviceOptions } from "@/content/services";

const include = ["Car make, model and year", "The exact message on the screen", "What you have already tried", "Anything that changed just before"];

export function RequestSection() {
  return (
    <section id="request" className="section -scroll-mt-4 bg-mist">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.25fr] xl:gap-x-24">
        <div>
          <h2 className="display-2 max-w-[12ch]">Tell us what’s going on</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-slate-deep">
            A few details are enough to start. The closer you are to what the screen really says, the more useful our answer
            will be.
          </p>
          <h3 className="mt-8 text-lg font-bold">Helpful to include</h3>
          <ul className="mt-3 max-w-md divide-y divide-line border-y border-line">
            {include.map((item) => (
              <li key={item} className="py-3 text-ink">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-slate-deep">Rather talk it through?</p>
          <a href={site.phoneHref} className="display-3 mt-1 flex min-h-11 w-fit items-center gap-3 text-navy hover:text-blue">
            <Phone aria-hidden className="size-5 text-teal" /> {site.phone}
          </a>
          <a href={site.emailHref} className="flex min-h-11 w-fit items-center gap-3 font-medium break-all text-navy hover:text-blue">
            <Mail aria-hidden className="size-5 shrink-0 text-teal" /> {site.email}
          </a>
        </div>
        <EnquiryForm services={serviceOptions} />
      </div>
    </section>
  );
}
