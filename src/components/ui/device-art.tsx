import type { DeviceKind } from "@/content/devices";

const ink = "var(--color-navy)";
const teal = "var(--color-teal)";
const amber = "var(--color-amber)";
const screen = "var(--color-navy-deep)";

const bars = (x: number, y: number) => (
  <path d={`M${x} ${y}v-3M${x + 5} ${y}v-6M${x + 10} ${y}v-9M${x + 15} ${y}v-12`} stroke={teal} strokeWidth="2.5" />
);

const art: Record<DeviceKind, React.ReactNode> = {
  factory: (
    <>
      <path d="M8 92c4-38 16-60 34-66h116c18 6 30 28 34 66" />
      <rect x="54" y="36" width="92" height="44" rx="5" fill={screen} />
      {bars(64, 70)}
      <path d="M92 52h42M92 62h28" stroke="#8fdcdc" strokeWidth="3" />
      <circle cx="78" cy="98" r="8" />
      <circle cx="122" cy="98" r="8" />
      <path d="M94 98h12" stroke={amber} strokeWidth="4" />
      <path d="M22 60h18M160 60h18M20 68h20M160 68h20" />
    </>
  ),
  "plug-in": (
    <>
      <rect x="52" y="20" width="84" height="56" rx="7" fill="#fff" />
      <rect x="60" y="28" width="68" height="28" rx="3" fill={screen} />
      {bars(68, 50)}
      <path d="M94 42h26" stroke="#8fdcdc" strokeWidth="3" />
      <path d="M64 66h8M82 66h8M100 66h8" />
      <circle cx="122" cy="66" r="3" fill={amber} stroke={amber} />
      <path d="M86 76v14h16V76M70 104h48l-8-14H78z" />
      <path d="M136 60c26 0 10 36 34 36" stroke={teal} />
      <rect x="162" y="90" width="26" height="13" rx="4" fill="#fff" />
    </>
  ),
  aftermarket: (
    <>
      <rect x="18" y="18" width="126" height="42" rx="5" fill="#fff" />
      <circle cx="36" cy="39" r="10" />
      <path d="M36 33v6" stroke={amber} strokeWidth="3" />
      <rect x="54" y="26" width="80" height="18" rx="3" fill={screen} />
      <path d="M62 35h36" stroke="#8fdcdc" strokeWidth="3" />
      {bars(112, 41)}
      <path d="M56 52h10M74 52h10M92 52h10M110 52h10" />
      <path d="M80 60v16c0 12 28 0 28 14" stroke={teal} />
      <rect x="92" y="84" width="78" height="24" rx="4" fill="#fff" />
      <path d="M102 96h22" />
      <circle cx="158" cy="96" r="3" fill={amber} stroke={amber} />
    </>
  ),
  portable: (
    <>
      <path d="M128 30 158 8" stroke={teal} />
      <rect x="66" y="26" width="68" height="84" rx="9" fill="#fff" />
      <rect x="74" y="34" width="52" height="32" rx="3" fill={screen} />
      {bars(80, 60)}
      <path d="M102 44h16" stroke="#8fdcdc" strokeWidth="3" />
      <circle cx="100" cy="88" r="13" />
      <circle cx="100" cy="88" r="4" fill={amber} stroke={amber} />
      <path d="M150 30a22 22 0 0 1 0 28M160 22a34 34 0 0 1 0 44" stroke={teal} />
    </>
  ),
};

/** Simple drawings of the four kinds of receiver. Generic shapes, not any brand's product. */
export function DeviceArt({ kind, className }: { kind: DeviceKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 116"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke={ink}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {art[kind]}
    </svg>
  );
}
