import { LegalContact, LegalPage, LegalSection } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description: "RadioTripCare is an independent assistance service and is not affiliated with any satellite radio provider. Read our full disclaimer.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      path="/disclaimer"
      intro="The short version: we are independent, we are not a satellite radio provider, and you can always deal with your provider directly."
    >
      <LegalSection title="We are independent">
        <p>
          RadioTripCare is an independent assistance service. We are not affiliated with, authorized by, endorsed by or otherwise
          connected to any satellite radio provider, radio manufacturer, carmaker or dealer.
        </p>
      </LegalSection>
      <LegalSection title="Names and trademarks">
        <p>
          Any company, product or vehicle names that appear on this website or in our replies belong to their owners. We use them
          only to describe what a customer is asking about. They do not suggest a partnership or an endorsement.
        </p>
      </LegalSection>
      <LegalSection title="You can contact your provider directly">
        <p>
          You do not need RadioTripCare to activate a radio or to change or cancel a plan. Your satellite radio provider has its
          own customer service, and only the provider can make those changes.
        </p>
      </LegalSection>
      <LegalSection title="No guarantees">
        <p>
          Reception depends on your location, your equipment and the provider’s network. We do not guarantee that our suggestions
          will fix a problem, that a radio can be activated or that a provider will offer a price, credit or refund.
        </p>
      </LegalSection>
      <LegalSection title="General information only">
        <p>
          Guidance on this website is for general information. It is not professional technical, legal or financial advice. Check
          your owner’s manual and your provider’s terms before you make a decision.
        </p>
      </LegalSection>
      <LegalSection title="Links to other websites">
        <p>We may link to other websites for convenience. We do not control them and are not responsible for their content.</p>
      </LegalSection>
      <LegalSection title="Photos">
        <p>Photos on this website are stock images. They do not show our staff, our customers or our offices.</p>
      </LegalSection>
      <LegalSection title="Questions">
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
