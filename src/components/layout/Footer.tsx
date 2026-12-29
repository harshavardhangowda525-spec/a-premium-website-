import Link from "next/link";
import { LogoMark } from "@/components/ui/Icons";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";
import { generalEnquiryLink } from "@/lib/booking";

const link = "inline-block py-1.5 text-white/75 transition-colors hover:text-white";
const heading = "mb-3 font-bold text-champagne";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="shell grid gap-12 pt-20 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_.7fr_1.6fr_1.1fr] lg:gap-10">
        <div>
          <Link href="/#home" className="inline-flex items-center gap-3" aria-label="HappyDent, home">
            <LogoMark className="h-10" />
            <span className="text-2xl font-extrabold tracking-[-0.03em]">HAPPYDENT</span>
          </Link>
          <p className="mt-5 max-w-xs leading-relaxed text-white/75">Family dental care in Laggere, Bengaluru, led by {site.doctor.name}.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className={`${heading} text-base tracking-normal`}>Explore</h2>
          <ul>{navigation.map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2 className={`${heading} text-base tracking-normal`}>Services</h2>
          <ul className="gap-x-8 xl:columns-2">{services.map((s) => <li key={s.slug}><Link className={link} href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className={`${heading} text-base tracking-normal`}>Visit or call</h2>
          <address className="leading-relaxed text-white/75 not-italic">
            {site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            <span className="block">{site.address.landmark}</span>
          </address>
          <ul className="mt-3 font-semibold">
            <li><a className={link} href={site.phone.href}>{site.phone.display}</a></li>
            <li><a className={link} href={generalEnquiryLink} target="_blank" rel="noopener noreferrer">WhatsApp the clinic</a></li>
            <li><a className={link} href={site.maps.directions} target="_blank" rel="noopener noreferrer">Directions on Google Maps</a></li>
          </ul>
        </div>
      </div>
      <p aria-hidden lang="kn" className="pointer-events-none -mb-[0.12em] text-center font-kannada text-[17.5vw] leading-[1.1] font-extrabold whitespace-nowrap text-white/[0.055] select-none">ಹ್ಯಾಪಿ ಡೆಂಟ್</p>
      <div className="relative border-t border-white/10 bg-navy-deep">
        <div className="shell flex flex-col gap-2 pt-6 pb-24 text-sm text-white/65 md:flex-row md:justify-between md:gap-10 md:pr-28 md:pb-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Photographs are representative. Treatments are subject to clinic confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
