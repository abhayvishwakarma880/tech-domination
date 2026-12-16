import Link from "next/link";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-24">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-horizontal-light.svg" alt="Tech Domination: website, app and software development" className="w-full max-w-xs" width={780} height={195} />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/60">{site.description}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-paper/50">Services</h2>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link className="transition-colors hover:text-blue" href={`/services/${s.slug}`}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-paper/50">Company</h2>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="transition-colors hover:text-blue" href="/#work">Work</Link></li>
            <li><Link className="transition-colors hover:text-blue" href="/#process">Process</Link></li>
            <li><Link className="transition-colors hover:text-blue" href="/#faq">FAQ</Link></li>
            <li><Link className="transition-colors hover:text-blue" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-paper/50">Get in touch</h2>
          <ul className="space-y-2.5 text-sm">
            <li><a className="transition-colors hover:text-blue" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>Lucknow, Uttar Pradesh, India</li>
            {site.instagram && <li><a className="transition-colors hover:text-blue" href={site.instagram}>Instagram</a></li>}
            {site.facebook && <li><a className="transition-colors hover:text-blue" href={site.facebook}>Facebook</a></li>}
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 py-6 text-xs text-paper/50">
        <p>© {new Date().getFullYear()} Tech Domination. All rights reserved.</p>
        <p>Website · App · Software, Lucknow</p>
      </div>
    </footer>
  );
}
