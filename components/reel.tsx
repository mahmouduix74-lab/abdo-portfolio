"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { projects, site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Lang } from "@/lib/i18n";
import { PlayButton } from "./play-button";
import { Scrubber } from "./scrubber";
import { ShowreelDialog } from "./showreel-dialog";
import { usePlayback } from "./use-playback";
import { Visual } from "./visual";

/** Seconds the hero takes to run through every clip once. */
const RUN = 30;

const total = projects.reduce((sum, p) => sum + p.duration, 0);
let cursor = 0;
const clips = projects.map((project) => {
  const start = cursor / total;
  cursor += project.duration;
  return { project, start, length: project.duration / total };
});

const clipAt = (progress: number) => {
  const index = clips.findLastIndex((clip) => progress >= clip.start);
  return Math.max(0, index);
};

/** Deterministic waveform, so server and browser draw the same path. */
const waveform = Array.from({ length: 240 }, (_, i) => {
  const beat = i % 12 === 0 ? 1 : 0.5;
  const h = Math.round(16 * beat * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31))));
  return `M${i * 5 + 2} ${17 - h}v${h * 2}`;
}).join("");

export function Reel({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const stage = useRef<HTMLElement>(null);
  const { progress, playing, toggle, seek } = usePlayback(RUN, stage, { autoplay: true, start: 0.05 });
  const [index, setIndex] = useState(() => clipAt(0.05));
  const { project } = clips[index];

  useMotionValueEvent(progress, "change", (value) => setIndex(clipAt(value)));

  const local = useTransform(progress, (value) => {
    const clip = clips[clipAt(value)];
    return (value - clip.start) / clip.length;
  });
  const left = useTransform(progress, (value) => `${value * 100}%`);

  return (
    <section ref={stage} data-cat={project.category} className="flex h-svh min-h-[42rem] flex-col bg-pit">
      <motion.div style={{ ["--t" as string]: local }} className="relative min-h-0 flex-1 overflow-hidden">
        {/* Wider than the stage on large screens, so the subject sits clear of the name. */}
        <div className="absolute inset-y-0 start-0 w-full lg:w-[136%]">
          <Visual project={project} />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-pit from-10% to-transparent to-75% lg:from-5% lg:to-45%" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-pit/85 to-transparent" />
        <div className="shell relative flex h-full flex-col justify-end gap-6 pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="mt-auto lg:mt-0">
            <h1>
              <span className="block text-[clamp(7rem,21vw,19rem)] leading-[.95]">{site.name[lang]}</span>
              <span className="mt-3 block text-3xl text-(--cat) sm:text-4xl">{site.role[lang]}</span>
            </h1>
            <p className="mt-3 max-w-[34ch] text-lg leading-relaxed sm:text-xl">{site.headline[lang]}</p>
          </div>
          <div className="flex items-center gap-4 lg:pb-1">
            <PlayButton playing={playing} onClick={toggle} labels={t} />
            <div className="min-w-44 leading-snug">
              <p className="font-poster text-2xl">{project.title[lang]}</p>
              <Link href={`/${lang}/work/${project.slug}`} className="text-link">
                {t.openProject}
              </Link>
            </div>
            {site.showreel && <ShowreelDialog url={site.showreel} labels={t} />}
          </div>
        </div>
      </motion.div>

      <Scrubber
        value={progress}
        onSeek={seek}
        label={t.timeline}
        valueText={project.title[lang]}
        className="-outline-offset-3! shrink-0 overflow-hidden py-4"
      >
        <div className="flex h-14">
          {clips.map((clip, i) => (
            <div
              key={clip.project.slug}
              data-cat={clip.project.category}
              style={{ width: `${clip.length * 100}%` }}
              className="min-w-0 border-e-2 border-pit"
            >
              <div
                dir="auto"
                className={`h-full truncate px-3 pt-1 text-sm font-semibold ${i === index ? "bg-(--cat) text-pit" : "bg-[color-mix(in_oklab,var(--cat)_38%,var(--color-pit))] text-paper"}`}
              >
                <span className="max-sm:hidden">{clip.project.title[lang]}</span>
              </div>
            </div>
          ))}
        </div>
        <svg
          viewBox="0 0 1200 34"
          preserveAspectRatio="none"
          className="mt-0.5 h-9 w-full bg-petrol stroke-seam"
          aria-hidden="true"
        >
          <path d={waveform} strokeWidth="2.5" />
        </svg>
        <motion.div style={{ left }} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-paper">
          <svg viewBox="0 0 20 18" className="absolute top-0 left-1/2 w-5 -translate-x-1/2 fill-paper" aria-hidden="true">
            <path d="M0 0h20v9L10 18 0 9z" />
          </svg>
        </motion.div>
      </Scrubber>
    </section>
  );
}
