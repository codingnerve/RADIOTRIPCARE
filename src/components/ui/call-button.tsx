import { Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/config/site";

export function CallButton({ className }: { className?: string }) {
  return (
    <ButtonLink href={site.phoneHref} className={className}>
      <Phone aria-hidden className="size-4" /> Call {site.phone}
    </ButtonLink>
  );
}
