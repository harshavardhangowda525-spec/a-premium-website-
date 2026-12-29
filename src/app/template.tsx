"use client";
import { m } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { glide } from "@/components/motion";

/** False until the first page has rendered, so the curtain never delays a first visit. */
let visited = false;

export default function Template({ children }: { children: ReactNode }) {
  const [curtain] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  return (
    <>
      {curtain && (
        <m.div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 -top-[10vh] z-[80] h-[120vh] bg-navy"
          initial={{ y: "0%", borderRadius: "0 0 0% 0%" }}
          animate={{ y: "-105%", borderRadius: "0 0 50% 50%" }}
          transition={{ duration: 0.9, ease: glide }}
        />
      )}
      {children}
    </>
  );
}
