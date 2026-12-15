import Image from "next/image";
import { CONTACT, NAV } from "@/data/site";
import FooterHeight from "./FooterHeight";

/** One slim band: logo, the same anchor links as the header, socials and copyright. */
export default function Footer() {
  return (
    <footer id="site-footer" className="bg-navy text-white">
      <FooterHeight />
      <div className="wrap flex flex-col gap-3 py-4 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
        <a href="#top" aria-label="Ramayana Suites & Resort, back to top" className="shrink-0 self-start xl:self-center">
          <Image src="/logo-white.png" alt="Ramayana Suites & Resort" width={480} height={223} className="h-[54px] w-auto" />
        </a>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-0">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="flex min-h-[44px] items-center text-[length:var(--nav-size)] text-white/85 transition-colors hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-wrap gap-x-5 text-[15px]">
          {CONTACT.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener" className="flex min-h-[44px] items-center text-white/80 transition-colors hover:text-gold">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="wrap border-t border-white/10 py-2.5 text-[14px] text-white/70">
        © 2026 <span translate="no">{CONTACT.name}</span> · {CONTACT.address}
      </p>
    </footer>
  );
}
