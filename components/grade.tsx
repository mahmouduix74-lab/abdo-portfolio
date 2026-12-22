"use client";

import Image from "next/image";
import { motion, useMotionValue, useTransform } from "motion/react";
import type { Project } from "@/content/site";
import { Scene } from "./scene";
import { Scrubber } from "./scrubber";

export function Grade({
  project,
  labels,
}: {
  project: Pick<Project, "scene" | "grade">;
  labels: { before: string; after: string; grade: string };
}) {
  const split = useMotionValue(0.5);
  const left = useTransform(split, (v) => `${v * 100}%`);
  const clipPath = useTransform(split, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);
  const tag = "absolute top-4 bg-pit px-3 py-1 font-semibold";

  return (
    <Scrubber value={split} onSeek={(v) => split.set(v)} label={labels.grade} className="aspect-video overflow-hidden">
      {project.grade ? (
        <Image src={project.grade.after} alt="" fill sizes="100vw" draggable={false} className="object-cover" />
      ) : (
        <Scene name={project.scene} />
      )}
      <span className={`${tag} right-4`}>{labels.after}</span>
      <motion.div style={{ clipPath }} className="absolute inset-0">
        {project.grade ? (
          <Image src={project.grade.before} alt="" fill sizes="100vw" draggable={false} className="object-cover" />
        ) : (
          // Flat, washed-out look of ungraded log footage.
          <div className="absolute inset-0 brightness-125 contrast-[.45] saturate-[.3]">
            <Scene name={project.scene} />
          </div>
        )}
        <span className={`${tag} left-4`}>{labels.before}</span>
      </motion.div>
      <motion.div style={{ left }} className="absolute inset-y-0 w-1 -translate-x-1/2 bg-paper">
        <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center bg-paper text-pit">
          <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
            <path d="M9 5v14l-7-7zM15 5v14l7-7z" />
          </svg>
        </span>
      </motion.div>
    </Scrubber>
  );
}
