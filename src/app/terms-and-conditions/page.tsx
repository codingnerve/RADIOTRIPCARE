import Link from "next/link";
import { LegalContact, LegalPage, LegalSection } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "The terms that apply when you use the RadioTripCare website and send a satellite radio help request.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      intro="These terms apply when you use radiotripcare.com or send us a request. If you do not agree with them, please do not use the website."
    >
      <LegalSection title="What we provide">
        <p>
          RadioTripCare is an independent assistance service. We provide general information and guidance about satellite radio
          in vehicles. We are not a satellite radio provider, and this website does not sell subscriptions or equipment or take
          payments.
        </p>
      </LegalSection>
      <LegalSection title="Your provider makes the final decisions">
        <p>
          Activation, channel lineups, prices, renewals, cancellations and refunds are handled by your satellite radio provider.
          We do not control them, and we do not guarantee that a radio will work, that a channel will return or that a price or
          refund will be offered. Your subscription is an agreement between you and the provider.
        </p>
      </LegalSection>
      <LegalSection title="Sending a request">
        <p>When you send us a request, you agree that:</p>
        <ul>
          <li>The information you provide is accurate, and you have permission to share it</li>
          <li>We may contact you about your request by phone or email</li>
          <li>You will not include payment card details, passwords or government ID numbers</li>
        </ul>
        <p>Sending a request does not activate a radio, and it does not start, change or cancel a subscription.</p>
      </LegalSection>
      <LegalSection title="Safety">
        <p>
          Never adjust your radio, read messages or follow our suggestions while driving. Park somewhere safe first. Leave wiring
          and repairs to a qualified installer, and check your warranty before any work is done.
        </p>
      </LegalSection>
      <LegalSection title="Using the website">
        <p>
          Please do not misuse the website. That includes sending spam or false requests, trying to get around security
          measures, interfering with how the website works, or collecting its content by automated means without our permission.
        </p>
      </LegalSection>
      <LegalSection title="Accuracy">
        <p>
          We try to keep our content current, but equipment, plans and provider policies change without notice. Confirm anything
          important with your provider before you rely on it. Our <Link href="/disclaimer">Disclaimer</Link> explains
          this in more detail.
        </p>
      </LegalSection>
      <LegalSection title="Content and trademarks">
        <p>
          The RadioTripCare name, logo, text and design belong to us or our licensors. You may view and print pages for personal
          use. Other names and trademarks belong to their owners.
        </p>
      </LegalSection>
      <LegalSection title="Limitation of liability">
        <p>
          The website is provided “as is.” To the extent the law allows, RadioTripCare is not liable for indirect or
          consequential losses, or for losses caused by provider decisions, service interruptions, equipment faults, third-party websites or reliance on
          general information published here. Nothing in these terms limits rights that cannot be limited by law.
        </p>
      </LegalSection>
      <LegalSection title="Changes to these terms">
        <p>We may update these terms. The version on this page applies from the date shown at the top.</p>
      </LegalSection>
      <LegalSection title="Questions">
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
