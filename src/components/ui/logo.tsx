import Image from "next/image";
import logoOnNavy from "@/assets/brand/logo-on-navy.png";
import logo from "@/assets/brand/logo.png";
import { cn } from "@/lib/cn";

type LogoProps = {
  /** "navy" uses the reversed artwork, for dark backgrounds. */
  tone?: "light" | "navy";
  /** Load straight away. Use when the logo is above the fold. */
  eager?: boolean;
  className?: string;
};

export function Logo({ tone = "light", eager = false, className }: LogoProps) {
  return (
    <Image
      src={tone === "navy" ? logoOnNavy : logo}
      alt="RadioTripCare: Travel Smarter. Stay Connected."
      sizes="256px"
      loading={eager ? "eager" : "lazy"}
      className={cn("h-11 w-auto max-[22rem]:h-9 lg:h-14", className)}
    />
  );
}
