"use client";

import { motion, useTransform } from "motion/react";
import { useRef } from "react";
import type { Project } from "@/content/site";
import { PlayButton } from "./play-button";
import { Scrubber } from "./scrubber";
import { usePlayback } from "./use-playback";
import { Visual } from "./visual";

/** Plays the drawn stand-in on project pages that have no video yet. */
export function ScenePlayer({
  project,
  labels,
}: {
  project: Pick<Project, "scene" | "poster">;
  labels: { play: string; pause: string; timeline: string };
}) {
  const stage = useRef<HTMLDivElement>(null);
  const { progress, playing, toggle, seek } = usePlayback(6, stage, { start: 0.45 });
  const width = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <motion.div ref={stage} style={{ ["--t" as string]: progress }} className="absolute inset-0">
      <Visual project={project} />
      <div dir="ltr" className="absolute inset-x-0 bottom-0 flex items-stretch bg-pit">
        <PlayButton playing={playing} onClick={toggle} labels={labels} />
        <Scrubber value={progress} onSeek={seek} label={labels.timeline} className="flex-1">
          <motion.div style={{ width }} className="h-full border-e-2 border-paper bg-(--cat)" />
        </Scrubber>
      </div>
    </motion.div>
  );
}
