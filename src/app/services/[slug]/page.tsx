import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MaskedHeading, Reveal } from "@/components/motion";
import { Booking } from "@/components/sections/Booking";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon, CheckIcon, PhoneIcon } from "@/components/ui/Icons";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const description = `${service.summary} Ask HappyDent Family Dental Care on Laggere Main Road, Bengaluru.`;
  return { title: service.title, description, openGraph: { title: service.title, description, type: "website", locale: "en_IN", siteName: site.name } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const at = services.indexOf(service);
  const others = [1, 2, 3].map((n) => services[(at + n) % services.length]);

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-navy text-white">
        <div className="shell relative z-10 grid gap-10 pt-28 lg:min-h-[44rem] lg:grid-cols-12 lg:pt-0">
          <div className="flex flex-col justify-center lg:col-span-6 lg:pt-32 lg:pb-20">
            <Link href="/#services" className="enter-up mb-7 inline-flex items-center gap-2 self-start py-2 font-semibold text-champagne"><ArrowIcon className="size-4 rotate-180" /> All services</Link>
            <h1 className="enter-up text-[clamp(2.5rem,1.5rem+3.8vw,4.75rem)]" style={{ animationDelay: ".1s" }}>{service.title}</h1>
            <p className="enter-up mt-6 max-w-xl text-lead leading-relaxed text-white/85" style={{ animationDelay: ".25s" }}>{service.intro}</p>
            <div className="enter-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".4s" }}>
              <ButtonLink href="#book" arrow magnetic className="w-full sm:w-auto">Request an appointment</ButtonLink>
              <ButtonLink href={site.phone.href} variant="ghostLight"><PhoneIcon className="size-4" /> Call the clinic</ButtonLink>
            </div>
          </div>
          <div className="enter-arch relative -mx-5 aspect-[5/4] overflow-hidden rounded-t-full sm:mx-auto sm:w-4/5 lg:absolute lg:right-[4vw] lg:bottom-0 lg:mx-0 lg:aspect-auto lg:h-[84%] lg:w-[40%]">
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width:1024px) 40vw, 100vw" style={{ objectPosition: service.imagePosition }} className="enter-settle object-cover" />
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <MaskedHeading text="How a visit usually goes" className="text-[clamp(2rem,1.4rem+2vw,3.25rem)] text-navy" />
            <ol className="mt-10">
              {service.steps.map((s, i) => (
                <li key={s.title}><Reveal delay={i * 0.08}>
                  <div className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-navy/15 py-7 sm:grid-cols-[6rem_1fr]">
                    <span aria-hidden className="text-4xl font-semibold tracking-[-0.05em] text-teal">{i + 1}</span>
                    <div><h3 className="text-xl text-navy">{s.title}</h3><p className="mt-2 max-w-lg text-lg leading-relaxed">{s.text}</p></div>
                  </div>
                </Reveal></li>
              ))}
            </ol>
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-start">
            <div className="rounded-[2rem] bg-sand p-7 sm:p-9">
              <h2 className="text-2xl tracking-[-0.03em] text-navy">Worth asking about if</h2>
              <ul className="mt-6 space-y-4">
                {service.signs.map((s) => <li key={s} className="flex gap-3 text-lg leading-snug"><CheckIcon className="mt-0.5 size-5 shrink-0 text-teal-deep" />{s}</li>)}
              </ul>
              <p className="mt-7 border-t border-navy/15 pt-5 text-[0.95rem] leading-relaxed">General information only, not a diagnosis. Please ask the clinic to confirm that this treatment is available.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <Booking concern={service.title} heading="Ask about a visit." />

      <section className="section-y">
        <div className="shell">
          <MaskedHeading text="Explore other care" className="mb-10 text-[clamp(2rem,1.4rem+2vw,3.25rem)] text-navy" />
          <ul>
            {others.map((o) => (
              <li key={o.slug} className="border-t border-navy/15 last:border-b">
                <Link href={`/services/${o.slug}`} className="group flex items-center gap-5 py-5 text-navy sm:gap-8">
                  <span className="relative size-18 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-36"><Image src={o.image} alt="" fill sizes="9rem" className="object-cover transition-transform duration-700 ease-glide group-hover:scale-110" /></span>
                  <span className="flex-1 text-xl font-semibold tracking-[-0.03em] transition-transform duration-500 ease-glide group-hover:translate-x-2 sm:text-3xl">{o.title}</span>
                  <ArrowIcon className="size-6 shrink-0 text-teal-deep" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
