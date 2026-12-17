"use client";

import { useEffect, useRef } from "react";
import { CANAL_Z, LOCATIONS, tractor } from "@/lib/game";
import { useStore } from "@/lib/store";

/** World -100..100 on both axes; north (-z) is up. The tractor marker is updated outside React each frame. */
export function MiniMap() {
  const marker = useRef<SVGGElement>(null);
  const discovered = useStore((s) => s.discovered);
  const nearby = useStore((s) => s.nearby);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (marker.current) {
        marker.current.setAttribute(
          "transform",
          `translate(${tractor.x.toFixed(1)} ${tractor.z.toFixed(1)}) rotate(${((-tractor.heading * 180) / Math.PI).toFixed(1)})`,
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="glass h-32 w-32 overflow-hidden rounded-2xl p-1 sm:h-40 sm:w-40" role="img" aria-label="Mini-map of the farm">
      <svg viewBox="-100 -100 200 200" className="h-full w-full">
        <rect x="-100" y="-100" width="200" height="200" fill="#6f8a45" opacity="0.55" rx="6" />
        {/* roads */}
        <g stroke="#c9a273" strokeWidth="5" strokeLinecap="round" opacity="0.9">
          <line x1="0" y1="78" x2="0" y2="-72" />
          <line x1="-36" y1="20" x2="36" y2="20" />
          <line x1="0" y1="-46" x2="-38" y2="-46" />
          <line x1="0" y1="-58" x2="44" y2="-58" />
        </g>
        {/* fields + canal */}
        <rect x="-34" y="-38" width="29" height="25" fill="#6b4a2e" opacity="0.9" rx="2" />
        <rect x="8" y="-38" width="29" height="25" fill="#c9a24a" opacity="0.9" rx="2" />
        <rect x="-100" y={CANAL_Z - 3.3} width="200" height="6.6" fill="#2c7da0" />
        <rect x="-4" y={CANAL_Z - 5} width="8" height="10" fill="#8b6238" />
        {LOCATIONS.map((l) => {
          const found = discovered.includes(l.id);
          const here = nearby === l.id;
          return (
            <g key={l.id}>
              {here && <circle cx={l.x} cy={l.z} r="11" fill="none" stroke="#e9a23b" strokeWidth="1.5" />}
              <circle cx={l.x} cy={l.z} r="5.5" fill={found ? "#e9a23b" : "#12201a"} stroke="#f6ecd6" strokeWidth="1.6" />
            </g>
          );
        })}
        <g ref={marker}>
          <polygon points="0,8 -5.5,-5 5.5,-5" fill="#e2701a" stroke="#fff" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}
