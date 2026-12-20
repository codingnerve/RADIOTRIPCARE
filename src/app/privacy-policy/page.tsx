import Link from "next/link";
import { LegalContact, LegalPage, LegalSection } from "@/components/sections/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What information RadioTripCare collects through this website, how we use it and the choices you have.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      intro="This policy explains what we collect when you use radiotripcare.com, why we collect it and what you can ask us to do with it."
    >
      <LegalSection title="Information you give us">
        <p>When you send the request form, we collect what you enter:</p>
        <ul>
          <li>Your name, email address and phone number</li>
          <li>What your request is about and the text of your message</li>
          <li>Your vehicle and radio, if you choose to tell us</li>
          <li>Whether you would like a call or an email, and that you agreed to be contacted</li>
        </ul>
        <p>
          Please do not send card numbers, bank details, account passwords or Social Security numbers. We do not ask
          for them on this website.
        </p>
      </LegalSection>
      <LegalSection title="Information collected automatically">
        <p>
          To limit spam, we turn the IP address behind each form submission into a scrambled code and keep it for a short time,
          usually no more than about ten minutes. Our hosting provider may also keep standard server logs, such as IP address,
          browser type and pages requested.
        </p>
        <p>This website does not set advertising or analytics cookies.</p>
      </LegalSection>
      <LegalSection title="How we use your information">
        <ul>
          <li>To read and respond to your request, including by phone or email</li>
          <li>To keep a record of our conversation with you</li>
          <li>To protect the website from spam and misuse</li>
          <li>To meet our legal obligations</li>
        </ul>
      </LegalSection>
      <LegalSection title="When we share it">
        <p>
          We do not sell your personal information. We share it only with service providers that help us run this website and
          respond to you, such as hosting and database providers, or when the law requires it. We will not contact your
          radio provider about you without your permission.
        </p>
      </LegalSection>
      <LegalSection title="How long we keep it">
        <p>
          We keep requests for as long as we need them to help you and to meet legal or record-keeping requirements. You can ask
          us to delete yours sooner.
        </p>
      </LegalSection>
      <LegalSection title="Your choices">
        <p>
          You can ask to see, correct or delete the personal information we hold about you, or tell us to stop contacting you.
          Depending on the state you live in, you may have additional rights. We may need to confirm your identity before we act
          on a request.
        </p>
      </LegalSection>
      <LegalSection title="Security">
        <p>
          We take reasonable steps to protect your information, but no website can promise complete security. If you think your
          information has been misused, please tell us right away.
        </p>
      </LegalSection>
      <LegalSection title="Children">
        <p>This website is not intended for children under 13, and we do not knowingly collect their information.</p>
      </LegalSection>
      <LegalSection title="Other websites">
        <p>
          If we link to another website, its own privacy policy applies once you leave ours. See our{" "}
          <Link href="/disclaimer">Disclaimer</Link> for more about those links.
        </p>
      </LegalSection>
      <LegalSection title="Changes to this policy">
        <p>If we change this policy, we will post the new version here and update the date at the top.</p>
      </LegalSection>
      <LegalSection title="Contact us about privacy">
        <LegalContact />
      </LegalSection>
    </LegalPage>
  );
}
