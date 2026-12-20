import { FaqList } from "@/components/sections/faq-list";
import { TextLink } from "@/components/ui/text-link";
import { homeFaqs } from "@/content/faqs";

export function FaqSection() {
  return (
    <section className="section bg-mist">
      <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="display-2 max-w-[12ch]">Common questions</h2>
          <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-slate-deep">
            Quick answers about your radio and about who we are.
          </p>
          <TextLink href="/faq" className="mt-4">
            Read the full FAQ
          </TextLink>
        </div>
        <FaqList faqs={homeFaqs} />
      </div>
    </section>
  );
}
