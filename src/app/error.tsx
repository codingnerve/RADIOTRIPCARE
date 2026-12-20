"use client";

import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section className="wrap py-24 lg:py-32">
      <h1 className="display-1 max-w-[14ch]">Something went wrong</h1>
      <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate">
        This page did not load properly. Try again, or contact us if it keeps happening.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button type="button" onClick={() => retry()}>
          Try again
        </Button>
        <ButtonLink href="/contact" variant="outline">
          Contact us
        </ButtonLink>
      </div>
    </section>
  );
}
