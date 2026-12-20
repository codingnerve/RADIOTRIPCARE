import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { JsonLd } from "@/components/ui/json-ld";
import { aboutFaqs, deviceFaqs, privacyFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about satellite radio activation, signal, missing channels and subscriptions, and about how RadioTripCare works as an independent service.",
  path: "/faq",
});

const faqGroups = [
  { title: "About RadioTripCare", faqs: aboutFaqs },
  { title: "Radio ID and messages", faqs: deviceFaqs },
  ...services.map(({ title, faqs }) => ({ title, faqs })),
  { title: "Privacy and safety", faqs: privacyFaqs },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Questions, answered"
        lede="Straight answers about your radio and about what we do. If yours is not here, send it to us."
        crumbs={[{ label: "FAQ", href: "/faq" }]}
      />
      <div className="wrap space-y-16 pb-24 lg:space-y-20 lg:pb-32">
        {faqGroups.map((group) => (
          <section key={group.title} className="grid gap-x-20 gap-y-6 lg:grid-cols-[1fr_1.8fr]">
            <h2 className="display-3 max-w-[16ch] lg:pt-4">{group.title}</h2>
            <FaqList faqs={group.faqs} />
          </section>
        ))}
      </div>
      <CtaBand />
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: faqGroups.flatMap((group) =>
            group.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          ),
        }}
      />
    </>
  );
}
