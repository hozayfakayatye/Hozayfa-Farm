"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { LOC_MAP } from "@/lib/game";
import { ContentSection } from "./SectionContent";

/** The portfolio section that opens when you enter a location (or pick it from the menu). */
export function Panel() {
  const panel = useStore((s) => s.panel);
  const close = useStore((s) => s.closePanel);
  const reduced = useStore((s) => s.reduced);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (panel) {
      opener.current = document.activeElement;
      closeBtn.current?.focus();
    } else if (opener.current instanceof HTMLElement) {
      opener.current.focus();
      opener.current = null;
    }
  }, [panel]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panel, close]);

  return (
    <AnimatePresence>
      {panel && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-40 flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.25 }}
        >
          <div className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]" onClick={close} aria-hidden="true" />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={LOC_MAP[panel].name}
            className="glass panel-scroll relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-10"
            initial={reduced ? false : { y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 240 }}
          >
            <button
              ref={closeBtn}
              onClick={close}
              aria-label="Close and keep exploring"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-xl transition hover:border-gold hover:text-gold"
            >
              ×
            </button>
            <ContentSection id={panel} domId={`panel-${panel}`} />
            <div className="mt-10 flex justify-end">
              <button onClick={close} className="btn-gold rounded-full px-6 py-3">
                Keep exploring
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
