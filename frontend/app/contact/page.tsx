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
      <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SplitText as="h1" onLoad className="text-[clamp(2.6rem,6.5vw,5.6rem)] font-bold leading-[1.03] tracking-[-0.04em]">
            Tell us about your *project.*
          </SplitText>
          <Reveal delay={0.4} className="mt-6 max-w-lg text-lg text-mute">
            <p>Share a few details and we will reply on WhatsApp. The first discussion is free, with no obligation.</p>
          </Reveal>
          <Reveal delay={0.5} className="mt-10">
            <div className="rounded-[1.75rem] border border-ink/10 bg-white p-5 shadow-[0_20px_60px_rgba(21,23,28,.06)] md:p-7">
              <ContactForm />
            </div>
          </Reveal>
        </div>
        <Reveal className="space-y-6 lg:pt-2">
          <div className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white p-2 shadow-[0_20px_60px_rgba(21,23,28,.06)]">
            <Image
              src="/illustrations/studio-dashboard.svg"
              alt="A preview of a clean, performance-focused business website and dashboard"
              width={560}
              height={360}
              className="h-auto w-full rounded-2xl"
            />
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">Email</dt>
              <dd className="mt-2 break-words text-base font-semibold md:text-lg">
                <a href={`mailto:${site.email}`} className="hover:text-blue">{site.email}</a>
              </dd>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-white p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-blue">Location</dt>
              <dd className="mt-2 text-base font-semibold md:text-lg">Lucknow, Uttar Pradesh, India</dd>
              <dd className="mt-1 text-sm text-mute">Working with clients across India</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
