import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { DeviceArt } from "@/components/ui/device-art";
import { devices } from "@/content/devices";
import { deviceFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Satellite Radio Devices",
  description:
    "Find out which satellite radio you have, where to look for its Radio ID and what tends to go wrong: factory, plug-in, aftermarket and portable receivers.",
  path: "/radio-devices",
});

export default function RadioDevicesPage() {
  return (
    <>
      <PageHero
        title="Find your radio and its ID"
        lede="Two cars of the same model can have different radios. Match yours to one of these four, and you will know where to look for the Radio ID and what to check first."
        crumbs={[{ label: "Radio Devices", href: "/radio-devices" }]}
      />
      <div className="wrap pb-12 lg:pb-16">
        {devices.map((device) => (
          <section
            key={device.kind}
            className="reveal grid items-center gap-x-16 gap-y-8 border-t border-line py-12 lg:grid-cols-[1fr_1.5fr] lg:py-14"
          >
            <div className="rounded-(--radius-panel) bg-mist p-8 lg:p-10">
              <DeviceArt kind={device.kind} className="mx-auto h-44 w-full lg:h-52" />
            </div>
            <div>
              <h2 className="display-2 text-[clamp(1.8rem,3vw,2.5rem)]!">{device.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate">{device.summary}</p>
              <dl className="mt-6 space-y-4">
                {[
                  { term: "How to spot it", text: device.spot },
                  { term: "Where the Radio ID is", text: device.radioId },
                  { term: "What to watch for", text: device.watchFor },
                ].map((row) => (
                  <div key={row.term} className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[11.5rem_1fr]">
                    <dt className="font-semibold text-navy">{row.term}</dt>
                    <dd className="max-w-[54ch] leading-relaxed text-ink">{row.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
        <p className="max-w-[70ch] border-t border-line pt-8 leading-relaxed text-slate">
          Menus and labels vary by brand, so your radio may differ a little. The owner’s manual is the best source for exact
          steps. Still not sure? Describe what you see and we will help you identify it.
        </p>
      </div>
      <section className="section bg-mist">
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="display-2 max-w-[12ch]">Two things people ask</h2>
          <FaqList faqs={deviceFaqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
