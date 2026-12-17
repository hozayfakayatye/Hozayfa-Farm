"use client";

import { PointerEvent, ReactNode } from "react";
import { input } from "@/lib/game";

type Key = keyof typeof input;

function Pad({ k, label, children, className = "" }: { k: Key; label: string; children: ReactNode; className?: string }) {
  const set = (v: boolean) => (e: PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (v) e.currentTarget.setPointerCapture(e.pointerId);
    input[k] = v;
  };
  return (
    <button
      aria-label={label}
      className={`touch-btn glass grid h-16 w-16 place-items-center rounded-2xl text-2xl active:bg-gold/40 ${className}`}
      onPointerDown={set(true)}
      onPointerUp={set(false)}
      onPointerCancel={set(false)}
      onPointerLeave={set(false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </button>
  );
}

/** On-screen controls, shown on touch devices. They write to the same input object as the keyboard. */
export function TouchControls() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex items-end justify-between px-4 [@media(hover:hover)_and_(pointer:fine)]:hidden">
      <div className="pointer-events-auto flex gap-3">
        <Pad k="left" label="Steer left">
          ◀
        </Pad>
        <Pad k="right" label="Steer right">
          ▶
        </Pad>
      </div>
      <div className="pointer-events-auto flex items-end gap-3">
        <Pad k="brake" label="Brake" className="!h-14 !w-14 text-sm font-semibold">
          STOP
        </Pad>
        <div className="grid gap-3">
          <Pad k="forward" label="Accelerate">
            ▲
          </Pad>
          <Pad k="back" label="Reverse">
            ▼
          </Pad>
        </div>
      </div>
    </div>
  );
}
