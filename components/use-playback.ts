"use client";

import { useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useState, type RefObject } from "react";

/** Looping playhead from 0 to 1. Holds while its element is off screen. */
export function usePlayback(
  seconds: number,
  stage: RefObject<HTMLElement | null>,
  { autoplay = false, start = 0 } = {},
) {
  const progress = useMotionValue(start);
  const [playing, setPlaying] = useState(false);
  const inView = useInView(stage);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (autoplay && !reduced) setPlaying(true);
  }, [autoplay, reduced]);

  useAnimationFrame((_, delta) => {
    if (playing && inView) progress.set((progress.get() + delta / 1000 / seconds) % 1);
  });

  return {
    progress,
    playing,
    toggle: () => setPlaying((p) => !p),
    seek: (value: number) => {
      setPlaying(false);
      progress.set(value);
    },
  };
}
