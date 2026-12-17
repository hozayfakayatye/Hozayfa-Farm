"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LOCATIONS, LOC_MAP, tractor } from "@/lib/game";
import { PROFILE } from "@/lib/content";
import { useStore } from "@/lib/store";
import { setSound } from "@/lib/audio";
import { MiniMap } from "./MiniMap";
import { TouchControls } from "./TouchControls";

const CAM_LABEL = { follow: "Driving view", iso: "Explore view", panorama: "Panorama" } as const;

function IconBtn({ label, onClick, children, active }: { label: string; onClick: () => void; children: React.ReactNode; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`glass grid h-11 min-w-[2.75rem] place-items-center rounded-full px-3 text-sm transition hover:border-gold hover:text-gold ${active ? "!border-gold text-gold" : ""}`}
    >
      {children}
    </button>
  );
}

/** Distance + arrow to the nearest undiscovered location. Updated outside React each frame. */
function Destination() {
  const discovered = useStore((s) => s.discovered);
  const text = useRef<HTMLSpanElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const goalName = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const left = LOCATIONS.filter((l) => !discovered.includes(l.id));
      if (left.length === 0) {
        if (goalName.current) goalName.current.textContent = "All locations discovered!";
        if (text.current) text.current.textContent = "";
        if (arrow.current) arrow.current.style.display = "none";
      } else {
        let best = left[0];
        let bd = Infinity;
        for (const l of left) {
          const d = Math.hypot(l.x - tractor.x, l.z - tractor.z);
          if (d < bd) {
            bd = d;
            best = l;
          }
        }
        if (goalName.current) goalName.current.textContent = best.name;
        if (text.current) text.current.textContent = `${Math.round(bd)} m`;
        if (arrow.current) {
          arrow.current.style.display = "inline-block";
          // bearing to the goal, relative to where the tractor is facing
          const bearing = Math.atan2(best.x - tractor.x, best.z - tractor.z);
          let rel = bearing - tractor.heading;
          rel = Math.atan2(Math.sin(rel), Math.cos(rel));
          // forward = up; turning left (positive heading) means goal on the left for positive rel
          arrow.current.style.transform = `rotate(${(-rel * 180) / Math.PI}deg)`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [discovered]);

  return (
    <div className="glass flex items-center gap-3 rounded-full py-2 pl-3 pr-5 text-sm" aria-live="off">
      <span ref={arrow} className="inline-block text-lg text-gold" aria-hidden="true">
        ▲
      </span>
      <span>
        <span className="block text-[10px] uppercase tracking-widest text-cream/50">Next destination</span>
        <span ref={goalName} className="font-medium" /> <span ref={text} className="text-cream/60" />
      </span>
    </div>
  );
}

export function HUD() {
  const s = useStore();
  const count = s.discovered.length;
  const total = LOCATIONS.length;
  const near = s.nearby ? LOC_MAP[s.nearby] : null;

  // toast auto-dismiss
  useEffect(() => {
    if (!s.toast) return;
    const t = setTimeout(() => s.setToast(null), 2600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.toast]);

  // sound follows the muted flag
  useEffect(() => {
    setSound(!s.muted);
  }, [s.muted]);

  function fullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.();
  }

  return (
    <>
      {/* top bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-start justify-between gap-3 p-3 sm:p-5">
        <div className="pointer-events-auto glass flex items-center gap-3 rounded-full py-2 pl-2 pr-5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gold font-display text-sm font-bold text-ink">{PROFILE.initials}</span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold tracking-wide">{PROFILE.siteTitle}</span>
            <span className="block text-[11px] text-cream/60">{PROFILE.subtitle}</span>
          </span>
        </div>

        <div className="pointer-events-auto flex flex-wrap justify-end gap-2">
          <IconBtn label={`Camera: ${CAM_LABEL[s.camMode]} (C)`} onClick={s.cycleCam}>
            <span aria-hidden="true">🎥</span>
            <span className="sr-only">{CAM_LABEL[s.camMode]}</span>
          </IconBtn>
          <IconBtn label={s.muted ? "Turn sound on (M)" : "Turn sound off (M)"} onClick={s.toggleMute} active={!s.muted}>
            <span aria-hidden="true">{s.muted ? "🔇" : "🔊"}</span>
          </IconBtn>
          <IconBtn label="Toggle fullscreen" onClick={fullscreen}>
            <span aria-hidden="true">⛶</span>
          </IconBtn>
          <div className="relative">
            <IconBtn label="Quick navigation menu" onClick={() => s.setMenu(!s.menuOpen)} active={s.menuOpen}>
              <span aria-hidden="true">☰</span>
              <span className="ml-2 hidden sm:inline">Sections</span>
            </IconBtn>
            <AnimatePresence>
              {s.menuOpen && (
                <motion.nav
                  aria-label="Portfolio sections"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="glass absolute right-0 top-14 w-64 rounded-2xl p-2"
                >
                  {LOCATIONS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => s.openPanel(l.id)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-cream/10"
                    >
                      <span>
                        <span className="block text-sm font-medium">{l.section}</span>
                        <span className="block text-xs text-cream/50">{l.name}</span>
                      </span>
                      <span className={`h-2.5 w-2.5 rounded-full ${s.discovered.includes(l.id) ? "bg-gold" : "border border-cream/40"}`} aria-hidden="true" />
                    </button>
                  ))}
                  <button onClick={s.skip} className="mt-1 w-full rounded-xl border-t border-cream/10 px-3 py-2.5 text-left text-sm text-gold transition hover:bg-cream/10">
                    Skip adventure → view portfolio
                  </button>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* bottom-left: mini-map + progress */}
      <div className="pointer-events-none fixed left-3 top-20 z-20 flex flex-col gap-3 sm:left-5 sm:top-24">
        <div className="pointer-events-auto">
          <MiniMap />
        </div>
        <div className="glass w-32 rounded-2xl p-3 sm:w-40" role="group" aria-label="Exploration progress">
          <div className="flex items-baseline justify-between text-xs text-cream/70">
            <span>Discovered</span>
            <span className="font-display text-base text-cream">
              {count}/{total}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream/15" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={count}>
            <div className="h-full rounded-full bg-gradient-to-r from-leaf to-gold transition-[width] duration-700" style={{ width: `${(count / total) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* destination + enter prompt */}
      <div className="pointer-events-none fixed inset-x-0 top-20 z-20 flex flex-col items-center gap-3 px-3 sm:top-5">
        <div className="pointer-events-auto hidden sm:block" />
        <Destination />
      </div>

      <AnimatePresence>
        {near && !s.panel && (
          <motion.div
            key={near.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="pointer-events-none fixed inset-x-0 bottom-28 z-30 flex justify-center px-4 sm:bottom-12"
          >
            <button onClick={() => s.openPanel(near.id)} className="btn-gold pointer-events-auto rounded-full px-7 py-3.5 text-base shadow-xl">
              <span className="block text-[11px] uppercase tracking-widest opacity-70">{near.name}</span>
              <span>
                Open {near.section} <kbd className="ml-2 hidden rounded bg-ink/15 px-1.5 text-xs sm:inline">E</kbd>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {s.toast && (
          <motion.div
            key={s.toast}
            role="status"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass pointer-events-none fixed left-1/2 top-36 z-30 -translate-x-1/2 rounded-full px-5 py-2 text-sm text-gold sm:top-24"
          >
            ✦ {s.toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* desktop key hints */}
      <p className="pointer-events-none fixed bottom-4 right-5 z-20 hidden text-xs text-cream/60 [@media(hover:hover)_and_(pointer:fine)]:block">
        <kbd>W A S D</kbd> / arrows drive · <kbd>Space</kbd> brake · <kbd>E</kbd> enter · <kbd>C</kbd> camera · <kbd>M</kbd> sound
      </p>

      <TouchControls />
    </>
  );
}
