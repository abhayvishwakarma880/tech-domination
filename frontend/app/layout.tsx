import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Website, App & Software Development Company in Lucknow | Tech Domination",
    template: "%s | Tech Domination",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "website development company in Lucknow",
    "web development Lucknow",
    "app development Lucknow",
    "software development company Lucknow",
    "custom software Lucknow",
    "SEO friendly website Lucknow",
    "Next.js developer Lucknow",
    "e-commerce website Lucknow",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Tech Domination | Website, App & Software Development in Lucknow",
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Tech Domination: your next customer is online. Be there." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Domination | Website, App & Software Development in Lucknow",
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F5F3EE",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/logo-square.png`,
      image: `${site.url}/og.png`,
      description: site.description,
      email: site.email,
      ...(site.hasRealPhone ? { telephone: `+${site.whatsapp}` } : {}),
      address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      areaServed: [
        { "@type": "City", name: "Lucknow" },
        { "@type": "Country", name: "India" },
      ],
      knowsAbout: ["Website development", "Mobile app development", "Custom software development", "Search engine optimisation"],
      ...(site.instagram || site.facebook ? { sameAs: [site.instagram, site.facebook].filter(Boolean) } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Marks that JS is running, so animation start-states never hide content from crawlers or no-JS visitors */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only z-[200] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
