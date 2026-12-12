import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import { CTA, FAQ, Intro, Lucknow, Principles, Process } from "@/components/Sections";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Website, App & Software Development Company in Lucknow | Tech Domination" },
  description:
    "Tech Domination is a Lucknow-based company building fast, SEO-ready websites, mobile apps and custom software for businesses across India. Get a free discussion today.",
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <Intro />
      <Services />
      <Work />
      <Principles />
      <Process />
      <Lucknow />
      <FAQ />
      <CTA />
    </>
  );
}
