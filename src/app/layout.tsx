import type { Metadata, Viewport } from "next";
import { Doto, Public_Sans, Schibsted_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { UtilityBar } from "@/components/layout/utility-bar";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/config/site";
import { serviceOptions } from "@/content/services";
import "./globals.css";

const publicSans = Public_Sans({ variable: "--font-public-sans", subsets: ["latin"] });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });
/** Dot-matrix face, used only on the radio display. */
const doto = Doto({ variable: "--font-doto", subsets: ["latin"], weight: "900" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: "#102B46" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth" className={`${publicSans.variable} ${schibsted.variable} ${doto.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-100 rounded-(--radius-control) bg-white px-4 py-3 font-semibold text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <UtilityBar />
        <SiteHeader services={serviceOptions} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <JsonLd
          data={{
            "@type": "Organization",
            name: site.name,
            url: site.url,
            logo: `${site.url}/logo.png`,
            description: site.description,
            ...(site.hasPhone && { telephone: site.phone }),
            ...(site.hasEmail && { email: site.email }),
          }}
        />
      </body>
    </html>
  );
}
