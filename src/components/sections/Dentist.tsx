"use client";
import Image from "next/image";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ImageReveal, MaskedHeading, Reveal } from "@/components/motion";
import { ButtonLink } from "@/components/ui/Button";
import { GlassTooth } from "@/components/ui/Icons";
import { site } from "@/content/site";

const approach = [
  { title: "Communication first", text: "Your concern, in your words, before any examination." },
  { title: "Personal consultations", text: "Advice shaped by your teeth, your habits and your budget." },
  { title: "Comfort throughout", text: "You're told what comes next, and you can ask to pause." },
];

/** Shown until the clinic supplies a photograph. See `doctor.portrait` in content/site.ts. */
function PortraitPlaceholder() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_70%_15%,#1f8f8c,transparent_70%),linear-gradient(160deg,#17405f,#0a1d30)]">
      <svg viewBox="0 0 500 640" aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M-40 ${330 + i * 46}C120 ${520 + i * 46} 380 ${520 + i * 46} 540 ${330 + i * 46}`} fill="none" stroke="#D9C6A5" strokeOpacity={0.42 - i * 0.06} />
        ))}
      </svg>
      <div className="absolute inset-x-0 top-[24%] mx-auto w-[38%]"><div className="drift"><GlassTooth id="dr" className="drop-shadow-[0_30px_50px_rgb(4_14_26/0.5)]" /></div></div>
      <p className="absolute inset-x-0 bottom-[15%] text-center text-sm font-semibold text-white/85">Portrait of {site.doctor.name} coming soon</p>
    </div>
  );
}

export function Dentist() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["14%", "-14%"]);
  return (
    <section ref={ref} id="dentist" className="section-y relative overflow-hidden">
      <m.p aria-hidden style={{ x }} className="pointer-events-none absolute bottom-0 left-0 text-[15vw] leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap text-champagne/25 select-none">{site.doctor.name}</m.p>
      <div className="shell relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:order-2 lg:col-span-6 lg:col-start-7">
          <ImageReveal className="mx-auto aspect-[4/5] w-full max-w-[36rem] rounded-t-full rounded-b-[2rem] shadow-soft" amount={3}>
            {site.doctor.portrait
              ? <Image src={site.doctor.portrait} alt={`${site.doctor.name}, dentist at HappyDent`} fill sizes="(min-width:1024px) 44vw, 100vw" className="object-cover" />
              : <PortraitPlaceholder />}
          </ImageReveal>
        </div>
        <div className="lg:col-span-6">
          <MaskedHeading text="Care That Begins With Understanding." className="text-title text-navy" />
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lead leading-relaxed">
              Meet <strong className="text-navy">{site.doctor.name}</strong>, your dentist at HappyDent. Patients describe her as friendly, patient and clear, and that is how a visit begins: with a conversation about what you feel, what worries you, and what you'd like to change.
            </p>
          </Reveal>
          <ul className="mt-9 max-w-xl space-y-6">
            {approach.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 0.08} y={22}>
                  <div className="grid grid-cols-[2.75rem_1fr] gap-4">
                    <svg viewBox="0 0 44 24" aria-hidden className="mt-1.5 w-11 text-teal"><path d="M4 5c8 16 28 16 36 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
                    <div><h3 className="text-lg text-navy">{a.title}</h3><p className="mt-1 leading-relaxed">{a.text}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-10"><ButtonLink href="#book" variant="navy" arrow magnetic>Request a consultation</ButtonLink></Reveal>
        </div>
      </div>
    </section>
  );
}
