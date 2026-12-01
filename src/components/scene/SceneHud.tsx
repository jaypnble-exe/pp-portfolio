"use client";

import { motion } from "motion/react";
import { useScene } from "@/lib/scenes";

/** Decorative thin progress line along the bottom of a scene. */
export function SceneHud() {
  const { progress } = useScene();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-x-4 bottom-5 h-px bg-white/8 desk:inset-x-10 desk:bottom-7">
        <motion.div className="h-full origin-left bg-white/40" style={{ scaleX: progress }} />
      </div>
    </div>
  );
}
