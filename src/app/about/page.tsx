import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { photos } from "@/content/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "RadioTripCare is an independent service that helps drivers with satellite radio problems. Learn what we do, what we do not do and how we work.",
  path: "/about",
});

const values = [
  { title: "Start with what you see", text: "“It stopped working” can mean five different things. We ask what the screen says before we guess at a cause." },
  { title: "Say it plainly", text: "You should not need to know what a tuner is to get your music back. We explain terms when they matter and skip them when they do not." },
  { title: "Be honest about limits", text: "Only your provider can activate a radio or change a plan. When that is the answer, we say so right away." },
  { title: "Ask for very little", text: "We need enough to understand the problem and reply to you. Card numbers and passwords are never part of that." },
];

const does = [
  "Explain what a message on your radio usually means",
  "Help you find your Radio ID and identify your receiver",
  "Suggest safe checks you can do yourself",
  "Prepare you to talk to your provider, dealer or installer",
];

const doesNot = [
  "Run a satellite network or represent a provider",
  "Activate radios or change, cancel or refund plans",
  "Sell subscriptions or take payments on this website",
  "Repair equipment or promise a result",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Help for the soundtrack to your drive"
        lede="RadioTripCare is an independent service that helps drivers across the United States make sense of their satellite radio."
        crumbs={[{ label: "About Us", href: "/about" }]}
        photo={photos.roadTripVan}
        focus="50% 68%"
      />

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.5fr]">
          <h2 className="display-2 max-w-[11ch]">Why we are here</h2>
          <div className="max-w-[64ch] space-y-5 text-lg leading-relaxed text-ink">
            <p>
              When a car radio goes silent, it is hard to know who to ask. The dealer points to the provider, the provider asks
              for an ID you have never heard of, and the screen offers two words of explanation.
            </p>
            <p>
              RadioTripCare helps with that first confusing step. You tell us what the radio is doing. We help you work out what
              it probably means, what to check and who can fix it, so you only have to explain it once.
            </p>
            <p>
              We are independent. We do not work for a satellite radio provider, a radio brand or a carmaker, which leaves us
              free to tell you when the answer is simply to call them.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="display-2 max-w-[13ch]">How we approach your problem</h2>
            <dl className="mt-9 space-y-7">
              {values.map((value) => (
                <div key={value.title} className="reveal">
                  <dt className="text-xl font-bold tracking-[-0.015em] text-navy">{value.title}</dt>
                  <dd className="mt-1.5 max-w-[56ch] leading-relaxed text-slate-deep">{value.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-4/5 overflow-hidden rounded-(--radius-panel) max-lg:aspect-3/2">
            <Image
              src={photos.driverDash.src}
              alt={photos.driverDash.alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 580px, 92vw"
              className="object-cover object-[60%_50%]"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="display-2 max-w-[18ch]">What we do, and what we leave to others</h2>
          <div className="mt-12 grid overflow-hidden rounded-(--radius-panel) border border-line md:grid-cols-2">
            <div className="p-8 lg:p-11">
              <h3 className="display-3">We do</h3>
              <ul className="mt-5 divide-y divide-line">
                {does.map((item) => (
                  <li key={item} className="py-3.5 text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-mist p-8 lg:p-11">
              <h3 className="display-3">We do not</h3>
              <ul className="mt-5 divide-y divide-line">
                {doesNot.map((item) => (
                  <li key={item} className="py-3.5 text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/services" variant="navy">
              See our services
            </ButtonLink>
            <ButtonLink href="/disclaimer" variant="outline">
              Read our disclaimer
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
