"use client";
import { AnimatePresence, m } from "framer-motion";
import { useRef, useState } from "react";
import { CountUp, MaskedHeading, Reveal, glide } from "@/components/motion";
import { ArrowIcon, Stars } from "@/components/ui/Icons";
import { site, testimonials } from "@/content/site";

const control = "grid size-13 place-items-center rounded-full border border-navy/25 text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white";

export function Testimonials() {
  const [[index, dir], setSlide] = useState<[number, number]>([0, 1]);
  const startX = useRef(0);
  const count = testimonials.length;
  const go = (d: number) => setSlide(([i]) => [(i + d + count) % count, d]);
  return (
    <section id="reviews" className="section-y overflow-hidden">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <MaskedHeading text="Real Experiences. Happier Smiles." className="text-[clamp(2.1rem,1.5rem+2vw,3.25rem)] text-navy" />
          <Reveal className="mt-9">
            <p className="text-[6.5rem] leading-[0.9] font-semibold tracking-[-0.07em] text-navy"><CountUp value={site.rating.score} decimals={1} /></p>
            <Stars className="mt-4 text-2xl text-[#b8995f]!" />
            <p className="mt-3 text-lg font-semibold text-navy">Google Rating</p>
            <p>{site.rating.count} Google Reviews</p>
            <a href={site.maps.listing} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 py-2 font-bold text-teal-deep underline decoration-teal/40 underline-offset-4 hover:decoration-teal-deep">Find us on Google Maps <ArrowIcon /></a>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-8">
          <div role="group" aria-roledescription="carousel" aria-label="Patient reviews" className="relative rounded-[2rem] bg-white p-6 shadow-soft sm:p-10 lg:p-14">
            <svg aria-hidden viewBox="0 0 60 44" className="h-9 text-teal sm:h-12"><path fill="currentColor" d="M0 44V25C0 10 8 2 24 0v9c-8 2-11 6-11 12h11v23H0Zm34 0V25C34 10 42 2 58 0v9c-8 2-11 6-11 12h11v23H34Z" /></svg>
            <div className="mt-7 grid" aria-live="polite">
              {/* Invisible copies hold the height of the longest review so nothing jumps. */}
              {testimonials.map((t) => <p key={t} aria-hidden className="invisible col-start-1 row-start-1 text-[clamp(1.35rem,1rem+1.7vw,2.35rem)] leading-[1.32] font-semibold tracking-[-0.03em]">{t}</p>)}
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <m.blockquote
                  key={index}
                  className="col-start-1 row-start-1 cursor-grab touch-pan-y select-none text-[clamp(1.35rem,1rem+1.7vw,2.35rem)] leading-[1.32] font-semibold tracking-[-0.03em] text-navy active:cursor-grabbing"
                  initial={{ opacity: 0, x: dir * 60, filter: "blur(6px)" }}
                  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, x: dir * -60, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: glide }}
                  onPointerDown={(e) => { startX.current = e.clientX; }}
                  onPointerUp={(e) => { const dx = e.clientX - startX.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}
                >
                  {testimonials[index]}
                </m.blockquote>
              </AnimatePresence>
            </div>
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-navy/12 pt-6">
              <div><p className="font-bold text-navy">Google review</p><p className="text-sm">{index + 1} of {count}</p></div>
              <div className="flex gap-2">
                <button type="button" aria-label="Previous review" onClick={() => go(-1)} className={control}><ArrowIcon className="size-5 rotate-180" /></button>
                <button type="button" aria-label="Next review" onClick={() => go(1)} className={control}><ArrowIcon className="size-5" /></button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
