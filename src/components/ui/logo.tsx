import { cn } from "@/lib/cn";

type Tone = "light" | "navy";

/** An open road that doubles as a radio mast, sending out two signal arcs. */
export function LogoMark({ tone = "light", className }: { tone?: Tone; className?: string }) {
  const onNavy = tone === "navy";
  return (
    <svg viewBox="0 0 48 46" aria-hidden="true" className={className} fill="none">
      <path fill={onNavy ? "#fff" : "#102B46"} d="M21.6 20h4.8c.8 0 1.5.5 1.7 1.3L35 43.2c.4 1.2-.5 2.3-1.7 2.3H14.7c-1.2 0-2.1-1.1-1.7-2.3L19.9 21.3c.2-.8.9-1.3 1.7-1.3Z" />
      <path stroke={onNavy ? "#102B46" : "#fff"} strokeWidth="2.4" strokeLinecap="round" d="M24 26v2.5M24 33.5v3M24 41.5v4" />
      <g strokeWidth="4.2" strokeLinecap="round">
        <path stroke="#18A6A6" d="M15.8 15.2a10 10 0 0 1 16.4 0" />
        <path stroke={onNavy ? "#8FDCDC" : "#1769AA"} d="M8.4 10.1a19 19 0 0 1 31.2 0" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "light", className }: { tone?: Tone; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark tone={tone} className="h-9 w-auto shrink-0 sm:h-10" />
      <span
        className={cn(
          "font-display text-[1.3rem] font-bold tracking-[-0.03em] max-[22rem]:text-[1.1rem] sm:text-[1.45rem]",
          tone === "navy" ? "text-white" : "text-navy",
        )}
      >
        RadioTripCare
      </span>
    </span>
  );
}
