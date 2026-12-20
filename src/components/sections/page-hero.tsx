import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/sections/breadcrumbs";
import type { Photo } from "@/content/images";

type PageHeroProps = {
  title: string;
  lede: string;
  crumbs: Crumb[];
  photo?: Photo;
  /** CSS object-position for the wide crop. */
  focus?: string;
  children?: ReactNode;
};

/** Same opening as the homepage: headline left, intro right, wide photo below. */
export function PageHero({ title, lede, crumbs, photo, focus = "50% 50%", children }: PageHeroProps) {
  return (
    <section className="wrap pt-6 lg:pt-8">
      <Breadcrumbs crumbs={crumbs} />
      <div className="grid items-end gap-x-16 gap-y-6 pt-8 pb-10 lg:grid-cols-[1.5fr_1fr] lg:pt-12 lg:pb-12">
        <h1 className="display-1 enter max-w-[14ch]">{title}</h1>
        <div className="enter [--delay:120ms]">
          <p className="max-w-[48ch] text-lg leading-relaxed text-slate">{lede}</p>
          {children}
        </div>
      </div>
      {photo && (
        <div className="relative aspect-4/3 overflow-hidden rounded-(--radius-panel) bg-navy sm:aspect-21/9 lg:aspect-[3/1]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1312px) 1216px, 94vw"
            className="object-cover"
            style={{ objectPosition: focus }}
          />
        </div>
      )}
    </section>
  );
}
