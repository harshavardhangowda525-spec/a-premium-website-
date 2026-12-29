"use client";
import Link from "next/link";
import { m, useMotionValue, useSpring } from "framer-motion";
import type { ReactNode, PointerEvent } from "react";
import { ArrowIcon } from "./Icons";

const styles = {
  teal: "bg-teal text-navy-deep hover:bg-[#3cbdb8]",
  navy: "bg-navy text-white hover:bg-navy-deep",
  ghostLight: "border border-white/35 text-white hover:border-white hover:bg-white/10",
  ghostDark: "border border-navy/25 text-navy hover:border-navy hover:bg-navy/5",
};

type Common = { children: ReactNode; variant?: keyof typeof styles; arrow?: boolean; className?: string; magnetic?: boolean };

function Magnetic({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  if (!enabled) return <>{children}</>;
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  return (
    <m.span className="inline-flex" style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </m.span>
  );
}

const base =
  "group/btn inline-flex min-h-13 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-[0.95rem] font-bold tracking-[-0.01em] whitespace-nowrap transition-colors duration-300";

const Inner = ({ children, arrow }: Pick<Common, "children" | "arrow">) => (
  <>
    {children}
    {arrow && (
      <span className="relative size-4 overflow-hidden">
        <ArrowIcon className="absolute inset-0 size-4 transition-transform duration-500 ease-glide group-hover/btn:translate-x-5" />
        <ArrowIcon className="absolute inset-0 size-4 -translate-x-5 transition-transform duration-500 ease-glide group-hover/btn:translate-x-0" />
      </span>
    )}
  </>
);

export function ButtonLink({ href, children, variant = "teal", arrow, className = "", magnetic = false }: Common & { href: string }) {
  const external = href.startsWith("http");
  const cls = `${base} ${styles[variant]} ${className}`;
  return (
    <Magnetic enabled={magnetic}>
      {external || href.startsWith("tel:") ? (
        <a href={href} className={cls} {...(external && { target: "_blank", rel: "noopener noreferrer" })}><Inner arrow={arrow}>{children}</Inner></a>
      ) : (
        <Link href={href} className={cls}><Inner arrow={arrow}>{children}</Inner></Link>
      )}
    </Magnetic>
  );
}

export function SubmitButton({ children, variant = "teal", arrow, className = "" }: Common) {
  return (
    <button type="submit" className={`${base} ${styles[variant]} ${className}`}><Inner arrow={arrow}>{children}</Inner></button>
  );
}
