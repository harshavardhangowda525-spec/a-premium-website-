"use client";
import { m } from "framer-motion";
import { useState } from "react";
import { MaskedHeading, Reveal, glide } from "@/components/motion";

const reasons = [
  { title: "Friendly, approachable care", text: "No question is too small and no worry is brushed aside. You'll be met with patience from the moment you walk in.", paths: ["M10 34c0-13 10-23 22-23s22 10 22 23-10 22-22 22c-4 0-8-1-11-3l-9 3 3-9c-3-4-5-8-5-13Z", "M23 35c4 8 14 8 18 0", "M25 26v.5", "M39 26v.5"] },
  { title: "Clear treatment explanations", text: "You hear what was found, what it means and what can be done, in plain language and before any decision.", paths: ["M14 10h26l10 10v34H14z", "M40 10v10h10", "M22 30h20", "M22 38h20", "M22 46h11"] },
  { title: "Patient-focused consultations", text: "The conversation starts with you: your concern, your history and what you'd like from treatment.", paths: ["M32 30a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z", "M12 54c1-11 9-17 20-17s19 6 20 17", "M27 21c2 4 8 4 10 0"] },
  { title: "Affordable dental care", text: "Options and costs are talked through first, so you can choose what works for your family.", paths: ["M32 56a24 24 0 1 0 0-48 24 24 0 0 0 0 48Z", "M23 21h18", "M23 29h18", "M23 21c14 0 14 16 0 16l14 11"] },
  { title: "Comfortable treatment", text: "A calm pace, a heads-up before each step, and time to pause whenever you need it.", paths: ["M32 54S9 41 9 25a12 12 0 0 1 23-5 12 12 0 0 1 23 5c0 16-23 29-23 29Z", "M22 30c4 8 16 8 20 0"] },
  { title: "Convenient follow-ups", text: "Return visits are arranged around your week, and a WhatsApp message is all it takes to ask for one.", paths: ["M10 14h44v40H10z", "M10 25h44", "M21 8v10", "M43 8v10", "m23 40 6 6 12-12"] },
];

export function WhyChoose() {
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="why-heading" className="grain section-y relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute -top-1/3 -right-1/5 size-[50rem] rounded-full bg-[radial-gradient(circle,rgb(22_166_161/0.3),transparent_65%)]" />
      <div className="shell relative z-10">
        <MaskedHeading id="why-heading" text="Why families choose HappyDent" className="mb-12 max-w-4xl text-title lg:mb-16" />
        <Reveal>
          <ul className="flex flex-col gap-3 lg:h-[31rem] lg:flex-row">
            {reasons.map((r, i) => {
              const on = i === active;
              return (
                <li key={r.title} className={`min-w-0 transition-[flex-grow] duration-700 ease-glide lg:basis-0 ${on ? "lg:grow-[3.4]" : "lg:grow"}`}>
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    className={`relative flex size-full items-start gap-5 overflow-hidden rounded-card border p-5 text-left transition-colors duration-500 lg:block lg:p-6 ${on ? "border-transparent bg-teal text-navy-deep" : "border-white/18 bg-white/[0.04]"}`}
                  >
                    <svg viewBox="0 0 64 64" aria-hidden className="size-11 shrink-0 lg:absolute lg:top-6 lg:left-5 lg:size-15" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      {r.paths.map((d, j) => (
                        <m.path key={`${j}-${on}`} d={d} initial={{ pathLength: on ? 0 : 1 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: glide, delay: j * 0.12 }} />
                      ))}
                    </svg>
                    <span className="block min-w-0 flex-1 lg:absolute lg:inset-x-6 lg:bottom-6">
                      <span className={`block font-bold tracking-[-0.025em] transition-[font-size] duration-500 ${on ? "text-xl lg:text-[2rem] lg:leading-[1.1]" : "pt-2.5 text-lg leading-snug lg:pt-0 lg:text-[1.05rem]"}`}>{r.title}</span>
                      <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-glide ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <span className="overflow-hidden"><span className="block pt-2.5 leading-relaxed font-medium lg:w-[21rem] lg:max-w-full lg:pt-4 lg:text-lg">{r.text}</span></span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
