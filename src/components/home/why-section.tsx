import Image from "next/image";
import { X } from "lucide-react";
import { TextLink } from "@/components/ui/text-link";
import { photos } from "@/content/images";

const reasons = [
  { title: "Independent, and open about it", text: "We do not represent a radio provider, so we can talk plainly about your options." },
  { title: "Nothing sensitive, ever", text: "Our form has no field for a card number or password, and our team will not ask for one." },
  { title: "Plain English", text: "You get specific checks to try and the exact question to ask, without the jargon." },
  { title: "Your choice of reply", text: "Pick a call or an email on the form, and that is how we answer." },
];

const limits = ["Activate radios or change plans", "Repair antennas or receivers remotely", "Promise a result that is up to someone else"];

export function WhySection() {
  return (
    <section className="section">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[0.82fr_1fr] xl:gap-x-24">
        <div className="relative min-h-96 overflow-hidden rounded-(--radius-panel) lg:min-h-full">
          <Image
            src={photos.canyonRoad.src}
            alt={photos.canyonRoad.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 540px, 92vw"
            className="object-cover object-[50%_65%]"
          />
        </div>
        <div>
          <h2 className="display-2 max-w-[14ch]">Why people ask RadioTripCare</h2>
          <dl className="mt-9 divide-y divide-line border-y border-line">
            {reasons.map((reason) => (
              <div key={reason.title} className="reveal grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[13rem_1fr]">
                <dt className="font-semibold text-navy">{reason.title}</dt>
                <dd className="leading-relaxed text-slate">{reason.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 rounded-(--radius-panel) bg-mist p-6 sm:p-7">
            <h3 className="text-lg font-bold">What we do not do</h3>
            <ul className="mt-3 grid gap-2">
              {limits.map((limit) => (
                <li key={limit} className="flex gap-3 text-ink">
                  <X aria-hidden className="mt-1 size-4.5 shrink-0 text-slate-deep" /> {limit}
                </li>
              ))}
            </ul>
          </div>
          <TextLink href="/about" className="mt-6">
            More about how we work
          </TextLink>
        </div>
      </div>
    </section>
  );
}
