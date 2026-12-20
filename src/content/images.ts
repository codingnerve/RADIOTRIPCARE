import type { StaticImageData } from "next/image";
import canyonRoad from "@/assets/images/canyon-road.jpg";
import driverDash from "@/assets/images/driver-dash.jpg";
import earthNight from "@/assets/images/earth-night.jpg";
import paperwork from "@/assets/images/paperwork.jpg";
import radioAntenna from "@/assets/images/radio-antenna.jpg";
import roadTripVan from "@/assets/images/road-trip-van.jpg";
import satelliteEarth from "@/assets/images/satellite-earth.jpg";
import supportDesk from "@/assets/images/support-desk.jpg";
import suvDesert from "@/assets/images/suv-desert.jpg";

export type Photo = { src: StaticImageData; alt: string };

/** Stock photos under the Unsplash License. Sources are listed in README.md. */
export const photos = {
  canyonRoad: { src: canyonRoad, alt: "Empty two-lane road running through a red rock canyon" },
  driverDash: { src: driverDash, alt: "Driver with one hand on the wheel beside a lit dashboard radio at dusk" },
  earthNight: { src: earthNight, alt: "City lights on Earth seen from orbit at night" },
  paperwork: { src: paperwork, alt: "Bills, a calculator and a pen spread out on a white table" },
  radioAntenna: { src: radioAntenna, alt: "Portable radio with its antenna raised, next to someone lying back to listen" },
  roadTripVan: { src: roadTripVan, alt: "Yellow van driving a desert highway toward red rock cliffs" },
  satelliteEarth: { src: satelliteEarth, alt: "Spacecraft orbiting above clouds and ocean" },
  supportDesk: { src: supportDesk, alt: "Desk with an open laptop and an office phone" },
  suvDesert: { src: suvDesert, alt: "White SUV parked in the open desert under a wide sky" },
} satisfies Record<string, Photo>;
