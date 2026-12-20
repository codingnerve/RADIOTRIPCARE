import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { CallButton } from "@/components/ui/call-button";
import { photos } from "@/content/images";

export function CtaBand() {
  return (
    <section className="on-navy relative isolate overflow-hidden bg-navy">
      <Image src={photos.earthNight.src} alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_60%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-20% via-navy/65 via-50% to-navy/0 max-sm:via-navy/80" />
      <div className="wrap py-24 lg:py-36">
        <h2 className="display-2 max-w-[15ch] text-white!">Tell us what your radio is doing</h2>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/85">
          Call or send a short request. We will tell you what it could be, what to try and who can fix it.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <CallButton />
          <ButtonLink href="/contact" variant="outline-light">
            Send a Request
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
