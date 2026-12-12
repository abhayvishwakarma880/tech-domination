import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { Reveal, SplitText } from "@/components/Motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Tech Domination in Lucknow to discuss your website, mobile app or custom software project. Reach us on WhatsApp or email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="container-x pb-24 pt-32 md:pb-36 md:pt-44">
      <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <SplitText as="h1" onLoad className="text-[clamp(2.6rem,6.5vw,5.6rem)] font-bold leading-[1.03] tracking-[-0.04em]">
            Tell us about your *project.*
          </SplitText>
          <Reveal delay={0.4} className="mt-6 max-w-lg text-lg text-mute">
            <p>Share a few details and we will reply on WhatsApp. The first discussion is free, with no obligation.</p>
          </Reveal>
          <Reveal delay={0.5} className="mt-12">
            <ContactForm />
          </Reveal>
        </div>
        <Reveal className="space-y-8 lg:pt-6">
          <div className="overflow-hidden rounded-[2rem]">
            <Image src="/og.png" alt="Tech Domination: your next customer is online. Be there." width={1200} height={630} className="h-auto w-full" />
          </div>
          <dl className="space-y-6">
            <div>
              <dt className="text-sm font-semibold uppercase tracking-[0.15em] text-blue">Email</dt>
              <dd className="mt-1 text-xl font-semibold">
                <a href={`mailto:${site.email}`} className="hover:text-blue">{site.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase tracking-[0.15em] text-blue">Location</dt>
              <dd className="mt-1 text-xl font-semibold">Lucknow, Uttar Pradesh, India</dd>
              <dd className="mt-1 text-mute">Working with clients across India</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
