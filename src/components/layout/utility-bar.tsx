import { Clock, Mail, Phone } from "lucide-react";
import { site } from "@/config/site";

const item = "inline-flex min-h-10 items-center gap-2 hover:text-white hover:underline hover:underline-offset-4";

export function UtilityBar() {
  return (
    <div className="on-navy bg-navy text-[0.875rem] text-white/80">
      <div className="wrap flex min-h-10 items-center justify-between gap-6">
        <p className="py-2">
          Independent <span className="max-sm:hidden">satellite </span>radio help<span className="max-lg:hidden">, not affiliated with any radio provider</span>
        </p>
        <ul className="flex shrink-0 items-center gap-6">
          {site.hours && (
            <li className="hidden items-center gap-2 lg:flex">
              <Clock aria-hidden className="size-4 text-teal-soft" /> {site.hours}
            </li>
          )}
          <li className="hidden md:block">
            <a href={site.emailHref} className={item}>
              <Mail aria-hidden className="size-4 text-teal-soft" /> {site.email}
            </a>
          </li>
          <li>
            <a href={site.phoneHref} className={item}>
              <Phone aria-hidden className="size-4 text-teal-soft" /> {site.phone}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
