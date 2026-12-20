import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
};

export function pageMetadata({ title, description, path, type = "website", publishedTime }: PageMeta): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const images = [
    { url: "/og.jpg", width: 1200, height: 630, alt: "RadioTripCare, independent car satellite radio help" },
  ];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_US",
      images,
      ...(type === "article" ? { type, publishedTime } : { type }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og.jpg"] },
  };
}
