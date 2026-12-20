export type DeviceKind = "factory" | "plug-in" | "aftermarket" | "portable";

export type Device = {
  kind: DeviceKind;
  title: string;
  summary: string;
  spot: string;
  radioId: string;
  watchFor: string;
};

export const devices: Device[] = [
  {
    kind: "factory",
    title: "Factory-installed radio",
    summary: "Built into the dashboard when the car was made.",
    spot: "There is a SAT button, or satellite appears as a source in the audio menu. The antenna is usually a small fin on the roof.",
    radioId: "Tune to channel 0, or look in the radio’s settings or system information screen.",
    watchFor: "The radio often shares a screen with navigation and the backup camera, so repairs usually go through a dealer.",
  },
  {
    kind: "plug-in",
    title: "Plug-in receiver",
    summary: "A small receiver in a dashboard cradle that plays through your car stereo.",
    spot: "It has its own screen, a power cord and a thin cable running to a small magnetic antenna.",
    radioId: "Tune to channel 0, or check the label on the back of the receiver.",
    watchFor: "The antenna works best flat on the outside of the roof. Pinched cables and loose power plugs cause many dropouts.",
  },
  {
    kind: "aftermarket",
    title: "Aftermarket stereo with tuner",
    summary: "A replacement stereo connected to a separate satellite tuner box.",
    spot: "The stereo brand does not match the car. The tuner is often hidden behind the dash or under a seat.",
    radioId: "Tune to channel 0, or read the label on the tuner box itself.",
    watchFor: "If the satellite source disappears from the menu, the cable between the stereo and the tuner is worth checking.",
  },
  {
    kind: "portable",
    title: "Portable or home radio",
    summary: "A receiver you carry with you or use in a dock or speaker at home.",
    spot: "It runs on a battery or wall power and is not wired into a vehicle.",
    radioId: "Look in the menu, on channel 0 or on the label under the battery or on the back.",
    watchFor: "Indoors, the antenna needs a window with a clear view of the sky. Turning it a little can make a big difference.",
  },
];
