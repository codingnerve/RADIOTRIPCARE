import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="wrap py-16 lg:py-24">
      {/* A car radio that cannot find the page. */}
      <div className="on-navy overflow-hidden rounded-(--radius-panel) bg-navy p-6 text-white sm:p-12 lg:p-16">
        <div
          aria-hidden
          className="max-w-3xl rounded-(--radius-control) border border-navy-line bg-[#071727] px-5 py-5 font-matrix font-black text-teal-soft uppercase sm:px-8 sm:py-7"
        >
          <p className="text-lg sm:text-2xl">Ch 404</p>
          <p className="mt-1 text-[clamp(1.5rem,6.5vw,3.4rem)] leading-tight whitespace-nowrap">No Signal Here</p>
        </div>
        <h1 className="display-1 mt-12 max-w-[14ch] text-white!">This page is off the air</h1>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-white/80">
          The address may have a typo, or the page may have moved. Let’s tune you back in.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">
            Contact our team
          </ButtonLink>
        </div>
      </div>
      <nav aria-label="Popular pages" className="mt-8 flex flex-wrap gap-x-10">
        <TextLink href="/services">Services</TextLink>
        <TextLink href="/radio-devices">Radio devices</TextLink>
        <TextLink href="/faq">Frequently asked questions</TextLink>
      </nav>
    </section>
  );
}
