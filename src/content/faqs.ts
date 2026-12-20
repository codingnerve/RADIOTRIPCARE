export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "Is RadioTripCare a satellite radio provider?",
    answer:
      "No. We are an independent assistance service. We do not run a satellite network, sell plans or represent any provider or radio manufacturer.",
  },
  {
    question: "What can you help me with?",
    answer:
      "We help you understand what your radio is telling you, suggest checks to try and work out what to ask your provider, dealer or installer. We cover activation, signal, missing channels and subscription questions.",
  },
  {
    question: "Where do I find my Radio ID?",
    answer:
      "On many radios, tune to channel 0 and the ID appears on the screen. You may also find it in the settings menu, or on a label on the receiver or tuner box. Copy it carefully, because it mixes letters and numbers.",
  },
  {
    question: "Why does my radio say “Acquiring Signal”?",
    answer:
      "It is searching for a satellite. Park outside under open sky and wait a few minutes. If the message stays, the antenna or its cable may need attention.",
  },
  {
    question: "What should I include in my request?",
    answer:
      "Your car’s make, model and year, the type of radio, the exact message on the screen and anything you have tried. If something changed just before the problem began, mention that too.",
  },
  {
    question: "Will you ask for my card number or password?",
    answer:
      "No. We do not need either one to help you. If someone who says they are from RadioTripCare asks for them, do not share them, and please let us know.",
  },
];

export const aboutFaqs: Faq[] = [
  homeFaqs[0],
  homeFaqs[1],
  homeFaqs[4],
  {
    question: "Do I have to go through RadioTripCare to fix my radio?",
    answer:
      "No. You can always contact your satellite radio provider, your dealer or an installer directly. We are here if you would like help understanding the problem first.",
  },
  {
    question: "Which vehicles do you help with?",
    answer:
      "Any make, as long as there is a satellite receiver to talk about. Equipment varies even within the same model, so we ask about the radio as well as the car.",
  },
];

export const deviceFaqs: Faq[] = [homeFaqs[2], homeFaqs[3]];

export const privacyFaqs: Faq[] = [
  homeFaqs[5],
  {
    question: "What happens to the details I submit?",
    answer:
      "We use them to review and answer your request. Our Privacy Policy explains what we collect, why, and how to ask us to delete it.",
  },
];
