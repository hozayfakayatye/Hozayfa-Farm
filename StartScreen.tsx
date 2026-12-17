"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/lib/content";
import { useStore } from "@/lib/store";

export function StartScreen() {
  const ready = useStore((s) => s.ready);
  const start = useStore((s) => s.start);
  const skip = useStore((s) => s.skip);
  const reduced = useStore((s) => s.reduced);
  const [fake, setFake] = useState(8);

  // the scene has no external assets, so "loading" is mostly shader compilation; show honest-looking progress
  useEffect(() => {
    if (ready) {
      setFake(100);
      return;
    }
    const t = setInterval(() => setFake((v) => Math.min(v + 4, 92)), 160);
    return () => clearInterval(t);
  }, [ready]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-ink/80 via-ink/40 to-ink/85 px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.p initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className="text-xs font-medium uppercase tracking-[0.35em] text-gold sm:text-sm">
        {PROFILE.brand}
      </motion.p>
      <motion.h1
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-4 font-display text-5xl font-semibold leading-none tracking-tight sm:text-7xl md:text-8xl"
      >
        {PROFILE.siteTitle}
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-5 font-display text-xl italic text-sand sm:text-2xl">
        {PROFILE.subtitle}
      </motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="mt-2 max-w-md text-cream/75">
        {PROFILE.title} — {PROFILE.tagline}
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }} className="mt-10 flex w-full max-w-xs flex-col items-center gap-3">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-cream/15" role="progressbar" aria-label="Loading the farm" aria-valuemin={0} aria-valuemax={100} aria-valuenow={fake}>
          <div className="h-full rounded-full bg-gradient-to-r from-leaf to-gold transition-[width] duration-300" style={{ width: `${fake}%` }} />
        </div>
        <button onClick={start} disabled={!ready} className="btn-gold mt-2 w-full rounded-full px-8 py-4 text-lg disabled:cursor-wait disabled:opacity-50">
          {ready ? "Start Adventure" : "Loading the farm…"}
        </button>
        <button onClick={skip} className="rounded-full px-5 py-2 text-sm text-cream/80 underline decoration-gold/60 underline-offset-4 transition hover:text-gold">
          Skip adventure — go straight to the portfolio
        </button>
        {reduced && <p className="mt-2 text-xs text-cream/55">Reduced motion is on: camera moves are simplified. The portfolio view is a calmer option.</p>}
      </motion.div>

      <p className="absolute bottom-5 text-xs text-cream/45">Drive with W A S D or the on-screen buttons · sound is off by default</p>
    </motion.div>
  );
}
