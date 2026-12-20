import { photos, type Photo } from "@/content/images";
import type { Faq } from "@/content/faqs";
import type { ServiceSlug } from "@/content/service-slugs";

export type ServiceIcon = "activation" | "signal" | "channels" | "subscription";

export type Service = {
  slug: ServiceSlug;
  icon: ServiceIcon;
  title: string;
  headline: string;
  summary: string;
  metaDescription: string;
  intro: string;
  photo: Photo;
  helpWith: string[];
  tryFirst: { title: string; text: string }[];
  next: string[];
  cannot: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "radio-activation",
    icon: "activation",
    title: "Radio Activation",
    headline: "Get your satellite radio ready to activate",
    summary:
      "New car, used car or a trial that ran out. We help you find your Radio ID and get everything lined up before you contact the provider.",
    metaDescription:
      "Independent help preparing to activate a car satellite radio: finding the Radio ID, checking the receiver and knowing what your provider will ask.",
    intro:
      "Only your satellite radio provider can switch a radio on. Most people get stuck before that point, hunting for an ID or guessing which radio they have. That is the part we help with.",
    photo: photos.suvDesert,
    helpWith: [
      "Finding the Radio ID on a factory, plug-in or aftermarket receiver",
      "Checking whether your car has a satellite receiver at all",
      "Getting a newly bought used car ready for service",
      "Making sense of a radio that asks you to subscribe",
      "Restarting a radio that has been off the air for a while",
    ],
    tryFirst: [
      {
        title: "Write down the Radio ID",
        text: "On many radios it appears when you tune to channel 0. On others it sits in the settings menu or on a label. Copy it one character at a time, because a zero is easy to mistake for a letter.",
      },
      {
        title: "Move the car outside",
        text: "The activation signal comes from a satellite. A garage roof, a parking deck or heavy tree cover can block it.",
      },
      {
        title: "Keep the radio on and tuned in",
        text: "Once the provider sends the signal, leave the radio on a satellite channel. It often takes several minutes to arrive.",
      },
    ],
    next: [
      "You send us the vehicle, the type of radio and what the screen says.",
      "We help you find the Radio ID and spot anything that could hold things up.",
      "You contact your provider with the right details in front of you.",
    ],
    cannot: [
      "We cannot activate a radio. Your provider does that.",
      "We cannot control how long the provider takes.",
      "We will never ask for your card number or account password.",
    ],
    faqs: [
      {
        question: "Can RadioTripCare switch my radio on?",
        answer:
          "No. Activation is done by your satellite radio provider. We help you get ready for it, so you have the Radio ID, the right receiver details and a clear idea of what to ask.",
      },
      {
        question: "I bought a used car and the satellite radio is silent. Why?",
        answer:
          "The previous owner’s plan usually ends or stays with them. The radio itself may be fine and simply have no active plan. Find the Radio ID first, then ask the provider what is available for it.",
      },
      {
        question: "How long does activation take?",
        answer:
          "It is often a matter of minutes once the provider sends the signal, but it can take longer. The radio needs to be on, outside and tuned to satellite for the signal to reach it.",
      },
    ],
  },
  {
    slug: "signal-reception",
    icon: "signal",
    title: "Signal & Reception",
    headline: "Find out why your radio keeps losing signal",
    summary:
      "Dropouts, silence or a screen stuck on “Acquiring Signal.” We help you tell a normal gap in coverage from a fault worth fixing.",
    metaDescription:
      "Troubleshooting help for car satellite radio signal problems: acquiring signal messages, antenna warnings, dropouts and reception after repairs.",
    intro:
      "Satellite radio needs a clear line to the sky, so short gaps are part of the deal. The useful question is whether yours are normal, or a sign that the antenna or wiring needs a look.",
    photo: photos.satelliteEarth,
    helpWith: [
      "A screen that stays on “Acquiring Signal” or “No Signal”",
      "Antenna warnings such as “Check Antenna”",
      "Audio that drops in garages, tunnels and city streets",
      "Reception that changed after a new windshield, roof rack or repair",
      "Describing the fault clearly to a dealer or installer",
    ],
    tryFirst: [
      {
        title: "Test it under open sky",
        text: "Park away from buildings and trees and leave the radio on for a few minutes. If it plays there, the location was probably the problem.",
      },
      {
        title: "Look at the antenna",
        text: "On many cars it is the small fin on the roof. Check for cracks, snow, ice or cargo covering it. On a plug-in radio, check that the magnetic antenna sits flat and the cable is not pinched.",
      },
      {
        title: "Restart the radio",
        text: "Switch the car off, open the driver’s door, wait a couple of minutes and start it again. That clears many one-time glitches.",
      },
    ],
    next: [
      "You tell us what the screen says, where it happens and when it began.",
      "We reply with a short list of checks and what each result would point to.",
      "If it looks like hardware, we help you explain it to a dealer or installer.",
    ],
    cannot: [
      "We cannot repair an antenna or receiver from a distance.",
      "We cannot see the car, so we talk about likely causes, not certainties.",
      "We cannot improve coverage in tunnels, garages or deep canyons.",
    ],
    faqs: [
      {
        question: "Is it normal for satellite radio to cut out?",
        answer:
          "Yes, for short stretches. Tunnels, parking garages, tall buildings and thick trees can all block the signal. If it cuts out under open sky, something else is going on.",
      },
      {
        question: "It says “Acquiring Signal” wherever I go. What does that mean?",
        answer:
          "If the message stays on for several minutes under open sky, the antenna, its cable or the receiver is a likely cause. Tell us what you have tried and we will suggest the next check.",
      },
      {
        question: "Could a new windshield or roof rack affect reception?",
        answer:
          "It can, if the work touched the antenna or its cable, or if something metal now sits over it. Mention any recent work when you contact us. It is often the best clue.",
      },
    ],
  },
  {
    slug: "missing-channels",
    icon: "channels",
    title: "Missing Channels",
    headline: "Work out where your channels went",
    summary:
      "Favorites gone, or a lineup that looks wrong? We help you check the plan, try a refresh and ask your provider the right question.",
    metaDescription:
      "Help with missing satellite radio channels: checking the plan, understanding a radio refresh and knowing what to ask your provider.",
    intro:
      "Your plan decides which channels your radio can play. When some disappear, the cause is usually the plan or an update the radio missed, and only sometimes the radio itself.",
    photo: photos.radioAntenna,
    helpWith: [
      "Channels that vanished when a trial or promotion ended",
      "A “Channel Unavailable” or “Not Subscribed” message",
      "What a radio refresh does, and when to try one",
      "A lineup that does not match the plan you are paying for",
      "One car that gets channels another car does not",
    ],
    tryFirst: [
      {
        title: "Check the plan on this radio",
        text: "Each radio has its own plan. Look up which one is attached to this Radio ID and whether it includes the channel you miss.",
      },
      {
        title: "Ask for a refresh",
        text: "Providers can resend the signal that tells a radio what it may play, usually online or by phone. Keep the car outside with the radio on while it arrives.",
      },
      {
        title: "Compare the Radio ID",
        text: "If you have more than one radio, make sure the ID on the account is the one in this car. Mix-ups are common after changing vehicles.",
      },
    ],
    next: [
      "You tell us which channels are missing and when you noticed.",
      "We help you narrow it down to the plan, a missed update or the receiver.",
      "You get a clear question to take to your provider.",
    ],
    cannot: [
      "We cannot add, unlock or restore channels.",
      "We cannot send a refresh signal. Only your provider can.",
      "We cannot promise that a refresh will fix it.",
    ],
    faqs: [
      {
        question: "What is a radio refresh?",
        answer:
          "It is a signal your provider sends to update what your radio is allowed to play. It can help when channels are missing even though the plan should include them.",
      },
      {
        question: "Why did channels disappear overnight?",
        answer:
          "The most common reason is a trial or promotional plan ending. Providers also change their lineups from time to time. Check the plan first, then try a refresh.",
      },
      {
        question: "Can you unlock channels that are not in my plan?",
        answer: "No. Nobody but your provider can change what your plan includes, and we would not offer to.",
      },
    ],
  },
  {
    slug: "subscription-help",
    icon: "subscription",
    title: "Subscription Questions",
    headline: "Understand your plan before you renew, move or cancel it",
    summary:
      "A renewal notice you did not expect, or a new car and an old plan. We help you read the terms and prepare for the call.",
    metaDescription:
      "Help understanding satellite radio subscriptions: renewal notices, trials, moving service to another car and what to ask before you cancel.",
    intro:
      "Trials turn into plans, prices change after a promotion and moving service between cars has its own steps. We help you understand what you have and what to ask. The decision stays yours.",
    photo: photos.paperwork,
    helpWith: [
      "Reading a renewal notice or a bill line by line",
      "What happens when a free trial ends",
      "Moving service from an old car to a new one",
      "Questions to ask before you change plans",
      "What to have ready if you want to cancel",
    ],
    tryFirst: [
      {
        title: "Find the renewal date and full price",
        text: "Look for the price after any promotion ends, along with the fees and taxes that come on top of it.",
      },
      {
        title: "Gather your account details",
        text: "Your provider will ask for the Radio ID and the name or email on the account. Share those with the provider only. We do not need your login.",
      },
      {
        title: "Decide what you want first",
        text: "Keep it, change it, move it or stop it. Knowing before you call makes the conversation much shorter.",
      },
    ],
    next: [
      "You tell us what you are trying to do and what the notice says.",
      "We explain the terms in plain English and suggest what to ask.",
      "You contact your provider and make the decision yourself.",
    ],
    cannot: [
      "We cannot change, cancel or refund a subscription.",
      "We do not sell plans or take payments on this website.",
      "We do not give legal or financial advice.",
    ],
    faqs: [
      {
        question: "Can you cancel my subscription for me?",
        answer:
          "No. Only you and your provider can do that. We can help you understand the terms and know what to have ready before you contact them.",
      },
      {
        question: "Do you sell satellite radio plans?",
        answer: "No. This website does not sell subscriptions or take payments.",
      },
      {
        question: "Can I move my plan to a new car?",
        answer:
          "Often, yes, but the rules depend on the plan. You will need the Radio ID from both cars. Ask your provider whether the price or the end date changes when you move it.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

/** The small part that navigation and forms need in the browser. */
export const serviceOptions = services.map(({ slug, icon, title }) => ({ slug, icon, title }));
export type ServiceOption = (typeof serviceOptions)[number];
