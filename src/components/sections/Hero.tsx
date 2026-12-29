"use client";
import Image from "next/image";
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { CountUp } from "@/components/motion";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon, GlassTooth, Stars } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { CONCERN_EVENT } from "@/lib/booking";

const headline = [["Your", "Smile"], ["Deserves", "the"], ["Best", "Care."]];
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const quickConcerns = [
  { label: "A checkup", value: "General Dental Checkups" },
  { label: "Tooth pain", value: "Tooth pain" },
  { label: "Cleaning", value: "Teeth Cleaning & Scaling" },
  { label: "Not sure yet", value: "Not sure yet" },
];

function AppointmentCard({ className = "" }: { className?: string }) {
  const choose = (value: string) => {
    window.dispatchEvent(new CustomEvent(CONCERN_EVENT, { detail: value }));
    document.getElementById("book")?.scrollIntoView();
  };
  return (
    <div className={`rounded-3xl border border-white/40 bg-white/85 p-5 text-navy shadow-float backdrop-blur-xl ${className}`}>
      <p className="text-lg font-bold tracking-[-0.02em]">What brings you in?</p>
      <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-0">
        {quickConcerns.map((c) => (
          <li key={c.value} className="lg:border-t lg:border-navy/10">
            <button type="button" onClick={() => choose(c.value)} className="group flex min-h-11 w-full items-center justify-between rounded-full bg-navy/6 px-4 text-left text-sm font-semibold transition-[padding,color] duration-300 hover:text-teal-deep lg:rounded-none lg:bg-transparent lg:px-0 lg:hover:pl-1.5">
              {c.label}<ArrowIcon className="size-4 text-teal-deep transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const wide = "(min-width: 1024px)";
/** Layers overlap only in the two-column layout, so scroll parallax is limited to it. */
const useWideLayout = () =>
  useSyncExternalStore(
    (cb) => { const q = window.matchMedia(wide); q.addEventListener("change", cb); return () => q.removeEventListener("change", cb); },
    () => window.matchMedia(wide).matches,
    () => false,
  );

function Stats({ className = "" }: { className?: string }) {
  return (
    <dl className={`enter-up grid grid-cols-3 gap-4 border-t border-white/15 pt-6 ${className}`} style={delay(1.15)}>
      {[
        { value: <CountUp value={site.rating.score} decimals={1} />, label: "Google Rating" },
        { value: <><CountUp value={site.rating.count} />+</>, label: "Patient Reviews" },
        { value: "Patient-first", label: "Dental Care", long: true },
      ].map((s) => (
        <div key={s.label} className="flex flex-col-reverse justify-end">
          <dt className="mt-1 text-[0.8rem] text-white/75 sm:text-sm">{s.label}</dt>
          <dd className={`flex h-9 items-center font-semibold tracking-[-0.04em] sm:h-11 ${s.long ? "text-[1.05rem] sm:text-2xl" : "text-3xl sm:text-4xl"}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const isWide = useWideLayout();
  const reduce = reduced || !isWide;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const still = [0, 0];
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? still : [0, 60]);
  const figureY = useTransform(scrollYProgress, [0, 1], reduce ? still : [0, 60]);
  const roomY = useTransform(scrollYProgress, [0, 1], reduce ? still : [0, 150]);
  const cardY = useTransform(scrollYProgress, [0, 1], reduce ? still : [0, -110]);

  // Layers shift by different amounts as the pointer moves, which gives the scene its depth.
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const figureX = useTransform(px, (v) => v * 14);
  const roomX = useTransform(px, (v) => v * -22);
  const toothX = useTransform(px, (v) => v * 46);
  const toothY = useTransform(py, (v) => v * 34);
  const onMove = (e: PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    px.set(e.clientX / window.innerWidth - 0.5);
    py.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section ref={ref} id="home" onPointerMove={onMove} className="grain relative isolate overflow-hidden bg-navy text-white lg:min-h-svh">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_82%_45%,rgb(22_166_161/0.38),transparent_70%),radial-gradient(45%_60%_at_0%_100%,rgb(217_198_165/0.16),transparent_70%)]" />
      <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full text-champagne/25">
        <path pathLength={1} className="draw-line" style={{ ...delay(0.5), animationDuration: "2.6s" }} d="M-60 520C260 1010 1040 1080 1500 330" fill="none" stroke="currentColor" />
        <path pathLength={1} className="draw-line" style={{ ...delay(0.7), animationDuration: "2.8s" }} d="M-60 600C280 1080 1080 1130 1500 430" fill="none" stroke="currentColor" strokeOpacity=".5" />
      </svg>

      <div className="shell relative grid pt-24 pb-10 lg:min-h-svh lg:pb-0 lg:grid-cols-12 lg:pt-0">
        <m.div style={{ y: textY }} className="relative z-10 flex flex-col justify-center lg:col-span-7 lg:min-h-svh lg:pt-26 lg:pb-10 short:pt-22 short:pb-5">
          <p lang="kn" className="enter-up mb-3 font-kannada lg:mb-5 text-lg text-champagne sm:text-xl short:mb-2" style={delay(0.2)}>{site.kannadaName}</p>
          <h1 className="text-display short:text-[min(5.75rem,10svh,6.4vw)]">
            {headline.map((words, li) => (
              <span key={li} className="block">
                {words.map((w, wi) => (
                  <span key={w}>
                    <span className="relative inline-block">
                      <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                        <span className="enter-word" style={delay(0.25 + li * 0.13 + wi * 0.07)}>{w}</span>
                      </span>
                      {w === "Smile" && (
                        <svg aria-hidden viewBox="0 0 200 26" preserveAspectRatio="none" className="absolute -bottom-[0.13em] left-[4%] h-[0.2em] w-[92%] overflow-visible text-teal">
                          <path pathLength={1} className="draw-line" style={delay(1.25)} d="M4 4c44 24 148 24 192 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                        </svg>
                      )}
                    </span>{" "}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="enter-up mt-5 max-w-[34rem] lg:max-xl:max-w-md lg:mt-7 text-lead leading-relaxed text-white/85 short:mt-4 short:text-[1.05rem]" style={delay(0.8)}>
            Thoughtful dental care, modern treatments, and a comfortable experience for every smile. Welcome to HappyDent Family Dental Care.
          </p>
          <div className="enter-up mt-6 flex flex-col lg:mt-8 short:mt-5 gap-3 sm:flex-row" style={delay(0.95)}>
            <ButtonLink href="#book" arrow magnetic className="w-full sm:w-auto">Book Your Appointment</ButtonLink>
            <ButtonLink href="#services" variant="ghostLight" magnetic className="w-full sm:w-auto">Explore Our Services</ButtonLink>
          </div>
          <Stats className="mt-12 max-w-md max-lg:hidden xl:max-w-xl short:mt-6 short:pt-4" />
        </m.div>

        <div className="relative mx-auto mt-9 aspect-[4/5] w-full max-w-[30rem] lg:absolute lg:right-[clamp(1.5rem,5vw,6rem)] lg:bottom-0 lg:mt-0 lg:aspect-auto lg:h-[min(84svh,60rem)] lg:w-[min(38vw,36rem)] lg:max-w-none">
          <div className="enter-arch absolute inset-0 overflow-hidden rounded-t-full bg-teal-deep">
            <m.div className="absolute -inset-x-[8%] -top-[24%] -bottom-[8%]" style={{ y: roomY, x: roomX }}>
              <Image src="/images/clinic-bright.jpg" alt="" fill sizes="(min-width:1024px) 44vw, 100vw" className="scale-110 object-cover object-[62%_50%] opacity-60 blur-[5px]" />
            </m.div>
            <div className="absolute inset-0 bg-[linear-gradient(200deg,rgb(217_198_165/0.5),rgb(22_166_161/0.45)_45%,rgb(16_42_67/0.85))]" />
            <m.div className="absolute inset-x-[-3%] top-[11%] bottom-0" style={{ y: figureY, x: figureX }}>
              <Image src="/images/hero-patient.webp" alt="Smiling Indian woman in an ivory and gold saree" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="enter-settle origin-bottom object-cover object-top drop-shadow-[0_20px_50px_rgb(10_29_48/0.55)]" />
            </m.div>
            <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-navy via-navy/45 to-transparent" />
          </div>

          <m.div aria-hidden style={{ x: toothX, y: toothY }} className="absolute top-[5%] -left-[5%] w-[21%] lg:-left-[9%]">
            <div className="drift [--tilt:-14deg]"><GlassTooth id="t1" className="drop-shadow-[0_18px_30px_rgb(4_14_26/0.45)]" /></div>
          </m.div>
          <m.div aria-hidden style={{ x: figureX, y: toothY }} className="absolute right-[-2%] bottom-[36%] w-[11%]">
            <div className="drift [--tilt:18deg]" style={{ animationDelay: "-4s" }}><GlassTooth id="t2" className="drop-shadow-[0_12px_20px_rgb(4_14_26/0.4)]" /></div>
          </m.div>

          <m.div style={{ y: cardY }} className="absolute inset-x-4 bottom-5 lg:inset-x-auto lg:right-auto lg:bottom-[8%] lg:left-[-5%] lg:w-54 xl:-left-[13%] xl:w-58 short:bottom-[5%] xl:short:-left-[25%]">
            <div className="enter-up" style={delay(1.35)}><AppointmentCard /></div>
          </m.div>
          <m.div style={{ y: cardY }} className="absolute right-[-4%] bottom-[7%] hidden w-44 xl:block short:hidden">
            <div className="enter-up overflow-hidden rounded-3xl bg-navy-deep shadow-float" style={delay(1.5)}>
              <div className="relative aspect-[4/3]"><Image src="/images/clinic-room.jpg" alt="Bright, modern dental treatment room" fill sizes="11rem" className="object-cover" /></div>
              <div className="p-4"><Stars className="text-sm" /><p className="mt-1.5 text-sm font-semibold">Care with {site.doctor.name}</p></div>
            </div>
          </m.div>
        </div>
        <Stats className="mt-8 lg:hidden" />
      </div>
    </section>
  );
}
