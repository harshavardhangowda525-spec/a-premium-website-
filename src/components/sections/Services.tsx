import Image from "next/image";
import Link from "next/link";
import { MaskedHeading, Reveal } from "@/components/motion";
import { ArrowIcon } from "@/components/ui/Icons";
import { services, type Service } from "@/content/services";

const span = {
  feature: "sm:col-span-2 sm:row-span-2",
  wide: "sm:col-span-2",
  single: "",
};
const sizes = {
  feature: "(min-width:1024px) 48vw, 100vw",
  wide: "(min-width:640px) 48vw, 7rem",
  single: "(min-width:1024px) 24vw, (min-width:640px) 48vw, 7rem",
};

/** Phones get a photo-and-text row; from tablet up the photo fills the card. The feature card always fills. */
function ServiceCard({ service: s }: { service: Service }) {
  const feature = s.size === "feature";
  return (
    <Link
      href={`/services/${s.slug}`}
      className={`group relative isolate flex h-full overflow-hidden rounded-card transition-shadow duration-500 hover:shadow-soft sm:block sm:bg-navy sm:text-white ${
        feature ? "min-h-[27rem] bg-navy text-white" : "min-h-32 bg-white text-charcoal"
      }`}
    >
      <div className={feature ? "absolute inset-0 -z-10" : "relative w-28 shrink-0 overflow-hidden sm:absolute sm:inset-0 sm:-z-10 sm:w-auto"}>
        <Image src={s.image} alt={s.imageAlt} fill sizes={sizes[s.size]} style={{ objectPosition: s.imagePosition }} className="object-cover transition-transform duration-[1.2s] ease-glide group-hover:scale-107" />
        <div className={`absolute inset-0 bg-linear-to-t from-navy-deep ${feature ? "via-navy-deep/75 via-28% to-transparent to-62%" : "hidden via-navy-deep/65 via-42% to-transparent to-85% sm:block"}`} />
      </div>
      <div className={`flex flex-1 flex-col justify-center sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-6 ${feature ? "absolute inset-x-0 bottom-0 p-6 lg:p-8!" : "p-4 pr-5"}`}>
        <h3 className={feature ? "text-[1.7rem] tracking-[-0.035em] lg:text-[2.3rem] lg:leading-[1.05]" : "text-[1.05rem] text-navy sm:text-xl sm:text-white"}>{s.title}</h3>
        <p className={`mt-1.5 leading-snug ${feature ? "mt-3! max-w-md text-white/85 lg:text-lg" : "text-[0.9rem] sm:max-w-sm sm:text-white/85"}`}>{s.summary}</p>
        <span className={`mt-3 inline-flex items-center gap-2 text-sm font-bold ${feature ? "text-champagne" : "text-teal-deep sm:text-champagne"}`}>
          Learn more <ArrowIcon className="size-4 transition-transform duration-500 ease-glide group-hover:translate-x-1.5" />
        </span>
      </div>
    </Link>
  );
}

export function Services() {
  return (
    <section id="services" className="section-y bg-sand">
      <div className="shell">
        <div className="mb-12 grid items-end gap-6 lg:mb-16 lg:grid-cols-12">
          <MaskedHeading text="Dental care for every stage of life." className="text-title text-navy lg:col-span-8" />
          <Reveal className="lg:col-span-4"><p className="text-lead leading-relaxed">Pick a treatment to see how a visit usually goes and when it's worth asking about.</p></Reveal>
        </div>
        <ul className="grid grid-flow-row-dense gap-3 sm:auto-rows-[18.5rem] sm:grid-cols-2 sm:gap-4 lg:auto-rows-[19rem] lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug} className={span[s.size]}><Reveal className="h-full" delay={(i % 4) * 0.07}><ServiceCard service={s} /></Reveal></li>
          ))}
        </ul>
        <p className="mt-8 text-[0.95rem]">Please ask the clinic to confirm that a treatment is available before you plan your visit.</p>
      </div>
    </section>
  );
}
