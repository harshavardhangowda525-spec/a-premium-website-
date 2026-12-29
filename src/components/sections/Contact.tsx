import { MaskedHeading, Reveal } from "@/components/motion";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { generalEnquiryLink } from "@/lib/booking";

export function Contact() {
  const hours: [string, string | null][] = [["Days", site.hours.days], ["Opens", site.hours.opens], ["Closes", site.hours.closes]];
  return (
    <section id="contact" className="section-y">
      <div className="shell">
        <MaskedHeading text="Find us beside Laggere Arch." className="mb-12 max-w-4xl text-title text-navy lg:mb-16" />
        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative h-[24rem] overflow-hidden rounded-[2rem] bg-sand sm:h-[30rem] lg:h-full lg:min-h-[38rem]">
              <a href={site.maps.listing} target="_blank" rel="noopener noreferrer" className="absolute inset-0 grid place-content-center gap-3 p-8 text-center font-bold text-navy"><PinIcon className="mx-auto size-10 text-teal-deep" />Open the clinic in Google Maps</a>
              <iframe title="Map showing HappyDent Family Dental Care on Laggere Main Road, Bengaluru" src={site.maps.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" allowFullScreen />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              <div className="flex-1 rounded-[2rem] bg-white p-6 shadow-soft sm:p-9">
                <h3 className="text-xl text-navy">{site.legalName}</h3>
                <p lang="kn" className="mt-1.5 font-kannada text-xl text-teal-deep">{site.kannadaName}</p>
                <address className="mt-6 flex gap-3.5 leading-relaxed not-italic">
                  <PinIcon className="mt-0.5 size-6 shrink-0 text-teal-deep" />
                  <span>{site.address.lines.map((l) => <span key={l} className="block">{l}</span>)}<strong className="mt-1 block text-navy">{site.address.landmark}</strong></span>
                </address>
                <a href={site.phone.href} className="mt-6 flex items-center gap-3.5 text-[clamp(1.4rem,1.1rem+1.2vw,1.9rem)] font-bold tracking-[-0.03em] text-navy transition-colors hover:text-teal-deep"><PhoneIcon className="size-6 shrink-0 text-teal-deep" />{site.phone.display}</a>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <ButtonLink href={site.maps.directions} variant="navy" arrow className="px-4!">Get directions</ButtonLink>
                  <ButtonLink href={generalEnquiryLink} variant="ghostDark" className="px-4!"><WhatsAppIcon /> WhatsApp us</ButtonLink>
                </div>
              </div>
              <div className="rounded-[2rem] bg-sand p-6 sm:p-9">
                <h3 className="text-xl text-navy">Business hours</h3>
                <dl className="mt-4 divide-y divide-navy/12">
                  {hours.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 py-3"><dt>{k}</dt><dd className={v ? "font-bold text-navy" : ""}>{v ?? "To be confirmed"}</dd></div>
                  ))}
                </dl>
                <p className="mt-3 text-[0.95rem]">Please call before you visit to check the day's timings.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
