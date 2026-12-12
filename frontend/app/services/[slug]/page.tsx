import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Btn from "@/components/Btn";
import { Reveal, SplitText } from "@/components/Motion";
import { ServiceArt } from "@/components/art";
import { CTA } from "@/components/Sections";
import { services, site, waLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.metaTitle} | Tech Domination`, description: s.metaDescription, url: `${site.url}/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.title,
        serviceType: s.title,
        description: s.metaDescription,
        url: `${site.url}/services/${s.slug}`,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: [{ "@type": "City", name: "Lucknow" }, { "@type": "Country", name: "India" }],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: s.title, item: `${site.url}/services/${s.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="container-x pt-32 md:pt-44">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-mute">
          <Link href="/" className="hover:text-blue">Home</Link> <span aria-hidden>/</span> <span className="text-ink">{s.title}</span>
        </nav>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SplitText as="h1" onLoad className="text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[1.04] tracking-[-0.04em]">
              {s.h1}
            </SplitText>
            <Reveal delay={0.4} className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
              <p>{s.summary}</p>
            </Reveal>
            <Reveal delay={0.55} className="mt-10 flex flex-wrap gap-4">
              <Btn href={waLink(`Hi Tech Domination, I'd like to discuss ${s.title.toLowerCase()}.`)}>Discuss your project</Btn>
              <Btn href="/contact" variant="ghost" arrow={false}>Contact page</Btn>
            </Reveal>
          </div>
          <Reveal className="rounded-[2rem] bg-white p-6 md:p-10">
            <ServiceArt kind={s.art} />
          </Reveal>
        </div>
      </section>

      <section className="container-x grid gap-12 py-24 md:py-36 lg:grid-cols-2">
        <Reveal stagger className="space-y-6 text-lg leading-relaxed text-ink/80">
          {s.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal>
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">What you get</h2>
          <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {s.includes.map((i) => (
              <li key={i} className="flex items-center gap-4 py-4">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden>
                    <path d="M3 8.5l3.2 3L13 5" />
                  </svg>
                </span>
                {i}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Who it is for</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {s.forWho.map((w) => (
                <li key={w} className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium">{w}</li>
              ))}
            </ul>
            <h2 className="mt-12 text-2xl font-bold tracking-tight md:text-3xl">Technology</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {s.tech.map((t) => (
                <li key={t} className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper">{t}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Questions</h2>
            <dl className="mt-6 space-y-8">
              {s.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-2 leading-relaxed text-mute">{f.a}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-24 md:py-32" aria-label="Other services">
        <h2 className="mb-8 text-sm font-semibold uppercase tracking-[0.2em] text-blue">Other services</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}`}
              data-cursor="Open"
              className="group flex items-center justify-between rounded-3xl border border-ink/10 p-8 transition-colors duration-500 hover:bg-ink hover:text-paper"
            >
              <span className="text-2xl font-bold tracking-tight md:text-3xl">{o.title}</span>
              <span className="text-2xl transition-transform duration-500 group-hover:translate-x-2">→</span>
            </Link>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
