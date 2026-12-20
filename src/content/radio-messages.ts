import type { ServiceSlug } from "@/content/service-slugs";

/** Typical screen messages. Wording differs between radios, so the copy says "usually". */
export const radioMessages: {
  screen: string;
  label: string;
  bars: 0 | 1 | 2 | 3 | 4;
  meaning: string;
  tryThis: string;
  guide: ServiceSlug;
}[] = [
  {
    screen: "Acquiring Signal",
    label: "Acquiring signal",
    bars: 1,
    meaning: "The radio is looking for a satellite and cannot find one yet.",
    tryThis: "Park outside with open sky above you and give it a few minutes.",
    guide: "signal-reception",
  },
  {
    screen: "Check Antenna",
    label: "Check antenna",
    bars: 0,
    meaning: "The radio has lost contact with its antenna. A loose or damaged cable is a common cause.",
    tryThis: "Look for damage on the roof antenna, or reseat the plug on a plug-in radio.",
    guide: "signal-reception",
  },
  {
    screen: "Ch Unavailable",
    label: "Channel unavailable",
    bars: 4,
    meaning: "The signal is fine, but this channel is not in the plan or the radio missed an update.",
    tryThis: "Check what your plan includes, then ask your provider for a refresh.",
    guide: "missing-channels",
  },
  {
    screen: "Not Subscribed",
    label: "Not subscribed",
    bars: 4,
    meaning: "The radio works but has no active plan. This is common after a trial ends or a car is sold.",
    tryThis: "Find the Radio ID, often shown on channel 0, before you contact the provider.",
    guide: "radio-activation",
  },
];

/** Everyday situations, separate from the on-screen messages above. */
export const commonIssues: { title: string; text: string; guide: ServiceSlug }[] = [
  {
    title: "The sound cuts out under bridges and in garages",
    text: "That is normal. The signal cannot pass through concrete, and it should return within seconds of open sky.",
    guide: "signal-reception",
  },
  {
    title: "I bought a used car and satellite radio will not play",
    text: "The last owner’s plan rarely comes with the car. The radio may only need a plan of its own.",
    guide: "radio-activation",
  },
  {
    title: "My favorite channels vanished",
    text: "Often a trial or promotion has ended. If your plan should include them, a refresh may help.",
    guide: "missing-channels",
  },
  {
    title: "My renewal costs more than I expected",
    text: "Introductory prices end. Check the date, the new price and the fees before you decide.",
    guide: "subscription-help",
  },
  {
    title: "It stopped working after a repair",
    text: "New glass, roof work or a stereo swap can disturb the antenna cable. Tell us what was done.",
    guide: "signal-reception",
  },
  {
    title: "I changed cars and want to keep my plan",
    text: "Many plans can move. You will need the Radio ID from the old car and the new one.",
    guide: "subscription-help",
  },
];
