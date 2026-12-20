import Image from "next/image";
import { Check } from "lucide-react";
import { RadioUnit } from "@/components/home/radio-unit";
import { ButtonLink } from "@/components/ui/button";
import { CallButton } from "@/components/ui/call-button";
import { photos } from "@/content/images";

const promises = [
  "Independent. We are not your radio provider.",
  "You choose a call or an email back.",
  "We never ask for card numbers or passwords.",
];

export function Hero() {
  return (
    <section className="wrap grid items-center gap-x-16 gap-y-10 pt-10 pb-16 lg:grid-cols-[1.08fr_1fr] lg:pt-10 lg:pb-20">
      <div>
        <h1 className="display-1 text-[clamp(2.7rem,5.3vw,4.9rem)]!">
          <span className="enter block">Car radio gone quiet?</span>{" "}
          <span className="enter block [--delay:120ms]">Let’s find out why.</span>
        </h1>
        <div className="enter [--delay:200ms]">
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-slate">
            Get plain-English help with your car’s satellite radio. Activation, lost signal, missing channels or a confusing
            renewal: tell us what you see, and we will help you work out the next step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton />
            <ButtonLink href="/#request" variant="outline">
              Send a Request
            </ButtonLink>
          </div>
          <ul className="mt-8 grid gap-2.5">
            {promises.map((promise) => (
              <li key={promise} className="flex gap-3 text-ink">
                <Check aria-hidden className="mt-1 size-4.5 shrink-0 text-teal" strokeWidth={2.5} /> {promise}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative isolate overflow-hidden rounded-(--radius-panel) bg-navy p-3 pt-48 sm:p-5 sm:pt-80 lg:pt-64">
        <div className="absolute inset-x-0 top-0 -z-10 h-72 sm:h-[28rem] lg:h-96">
          <Image
            src={photos.driverDash.src}
            alt={photos.driverDash.alt}
            fill
            preload
            fetchPriority="high"
            placeholder="blur"
            sizes="(min-width: 1024px) 620px, 94vw"
            className="object-cover object-[52%_50%]"
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy to-navy/0" />
        </div>
        <p className="mb-3 w-fit rounded-(--radius-control) bg-navy-deep/85 px-3 py-1.5 text-[0.9rem] font-medium text-white">
          What does your radio say?
        </p>
        <RadioUnit />
      </div>
    </section>
  );
}
