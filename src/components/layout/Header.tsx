"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { glide } from "@/components/motion";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark, PhoneIcon } from "@/components/ui/Icons";
import { navigation, site } from "@/content/site";

/** Highlights the menu item for the section currently on screen. */
function useActiveSection(pathname: string) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (pathname !== "/") { setActive(pathname.startsWith("/services") ? "services" : ""); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navigation.forEach(({ href }) => {
      const el = document.getElementById(href.split("#")[1]);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
  return active;
}

export function Header() {
  const pathname = usePathname();
  const active = useActiveSection(pathname);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    if (Math.abs(y - prev) > 4) setHidden(y > prev && y > 500);
  });

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key !== "Tab") return;
      const items = [toggle.current!, ...drawer.current!.querySelectorAll<HTMLElement>("a")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const light = open || !solid;
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color,box-shadow,color] duration-500 ease-glide focus-within:translate-y-0 ${hidden && !open ? "-translate-y-full" : ""} ${
          light ? "text-white" : "bg-ivory/90 text-navy shadow-[0_1px_0_rgb(16_42_67/0.08)] backdrop-blur-xl"
        }`}
      >
        <div className="shell flex h-18 items-center justify-between gap-6 lg:h-22">
          <Link href="/#home" onClick={() => setOpen(false)} className="flex items-center gap-2.5" aria-label="HappyDent, home">
            <LogoMark className="h-8" />
            <span className="text-[1.2rem] font-extrabold tracking-[-0.03em]">HAPPYDENT</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map(({ label, href }) => {
                const on = active === href.split("#")[1];
                return (
                  <li key={href}>
                    <Link href={href} aria-current={on ? "location" : undefined} className="group relative block px-3.5 py-3 text-[0.93rem] font-semibold">
                      {label}
                      <svg viewBox="0 0 40 8" className={`absolute bottom-0.5 left-1/2 w-7 -translate-x-1/2 text-teal transition-[clip-path] duration-500 ease-glide ${on ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)]"}`} aria-hidden>
                        <path d="M2 2c8 6 28 6 36 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <ButtonLink href="#book" variant={light ? "teal" : "navy"} className="min-h-11! px-5! py-2.5! text-sm!">Book Appointment</ButtonLink>
            </span>
            <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="relative grid size-12 place-items-center rounded-full lg:hidden">
              <span className={`absolute h-0.5 w-6 rounded bg-current transition-transform duration-500 ease-glide ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-0.5 w-6 rounded bg-current transition-transform duration-500 ease-glide ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            ref={drawer}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-navy text-white lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 36px)" }}
            transition={{ duration: 0.75, ease: glide }}
          >
            <div className="shell flex min-h-full flex-1 flex-col justify-between gap-8 pt-24 pb-8">
              <ul>
                {navigation.map(({ label, href }, i) => (
                  <li key={href} className="overflow-hidden border-b border-white/12">
                    <m.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: glide, delay: 0.12 + i * 0.05 }}>
                      <Link href={href} onClick={() => setOpen(false)} className="block py-3.5 text-[1.9rem] font-semibold tracking-[-0.04em]">{label}</Link>
                    </m.div>
                  </li>
                ))}
              </ul>
              <m.div className="space-y-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}>
                <span className="block" onClick={() => setOpen(false)}><ButtonLink href="#book" arrow className="w-full">Book Appointment</ButtonLink></span>
                <a href={site.phone.href} className="flex items-center gap-3 py-1 font-semibold"><PhoneIcon /> {site.phone.display}</a>
                <p lang="kn" className="font-kannada text-lg text-champagne">{site.kannadaName}</p>
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
