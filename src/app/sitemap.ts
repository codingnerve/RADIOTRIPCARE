import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/radio-devices",
    "/about",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
  ].map((path) => ({ url: `${site.url}${path}` }));
}
