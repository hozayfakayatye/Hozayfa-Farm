"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { HUD } from "./ui/HUD";
import { Panel } from "./ui/Panel";
import { StartScreen } from "./ui/StartScreen";
import { ContentSite } from "./ui/ContentSite";

// The whole 3D world is lazy-loaded on the client only, so the page shell stays small and fast.
const Scene = dynamic(() => import("./world/Scene"), { ssr: false });

export default function Experience() {
  const phase = useStore((s) => s.phase);
  const setReduced = useStore((s) => s.setReduced);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [setReduced]);

  if (phase === "content") return <ContentSite />;

  return (
    <div className="fixed inset-0 bg-ink">
      <Scene />
      <AnimatePresence>{phase === "start" && <StartScreen key="start" />}</AnimatePresence>
      {phase === "play" && (
        <>
          <HUD />
          <Panel />
        </>
      )}
    </div>
  );
}
