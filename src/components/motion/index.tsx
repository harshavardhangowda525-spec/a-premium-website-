"use client";
import { LazyMotion, MotionConfig, animate, domAnimation, m, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

export const glide = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Fades and lifts its children in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 36, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.95, ease: glide, delay }}
    >
      {children}
    </m.div>
  );
}

/** Section heading whose words rise out from behind a mask. */
export function MaskedHeading({ text, className, id, as: Tag = "h2" }: { text: string; className?: string; id?: string; as?: "h1" | "h2" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const shown = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <Tag ref={ref} id={id} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom">
            <m.span
              data-reveal
              className="inline-block origin-bottom-left"
              initial={{ y: "115%", rotate: 5 }}
              animate={shown ? { y: "0%", rotate: 0 } : undefined}
              transition={{ duration: 0.95, ease: glide, delay: i * 0.055 }}
            >
              {word}
            </m.span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/** Uncovers an image with a wipe, then lets it drift gently on scroll. */
export function ImageReveal({ children, className = "", amount = 7, delay = 0 }: { children: ReactNode; className?: string; amount?: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <m.div
        data-reveal
        className="absolute inset-0 bg-sand"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={shown ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.25, ease: glide, delay }}
      >
        <m.div className="absolute inset-x-0 -inset-y-[9%]" style={reduce ? undefined : { y }}>{children}</m.div>
      </m.div>
    </div>
  );
}

export function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!shown || reduce) return;
    const c = animate(0, value, {
      duration: 2, ease: glide, delay: 0.5,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = v.toFixed(decimals); },
    });
    return () => c.stop();
  }, [shown, reduce, value, decimals]);
  return <span ref={ref} className="tabular-nums">{value.toFixed(decimals)}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <m.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-teal" style={{ scaleX }} />;
}
