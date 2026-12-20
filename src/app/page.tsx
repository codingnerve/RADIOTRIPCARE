import { DevicesSection } from "@/components/home/devices-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { IssuesSection } from "@/components/home/issues-section";
import { RequestSection } from "@/components/home/request-section";
import { ServicesSection } from "@/components/home/services-section";
import { StepsSection } from "@/components/home/steps-section";
import { WhySection } from "@/components/home/why-section";
import { CtaBand } from "@/components/sections/cta-band";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "RadioTripCare | Independent Car Satellite Radio Help",
  description:
    "Independent help with car satellite radio: activation, signal problems, missing channels and subscription questions. Not affiliated with any radio provider.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <RequestSection />
      <ServicesSection />
      <StepsSection />
      <IssuesSection />
      <DevicesSection />
      <WhySection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
