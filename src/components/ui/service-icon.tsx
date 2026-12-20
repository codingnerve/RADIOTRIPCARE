import { CirclePower, ListMusic, ReceiptText, SatelliteDish, type LucideProps } from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/content/services";

const icons = {
  activation: CirclePower,
  signal: SatelliteDish,
  channels: ListMusic,
  subscription: ReceiptText,
} satisfies Record<ServiceIconName, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden strokeWidth={1.75} {...props} />;
}
