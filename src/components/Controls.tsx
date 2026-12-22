"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { Content } from "@/content/types";
import {
  applyLook,
  defaultLook,
  limits,
  loadLook,
  paletteCount,
  saveLook,
  type Look,
} from "@/lib/look";

const between = ([min, max]: readonly [number, number]) =>
  Math.round(min + Math.random() * (max - min));

export function Controls({ text }: { text: Content["controls"] }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [look, setLook] = useState<Look>(defaultLook);
  const current = useRef<Look>(defaultLook);
  const running = useRef<{ stop: () => void } | null>(null);

  function show(next: Look) {
    current.current = next;
    applyLook(next);
    setLook(next);
  }

  function springTo(target: Look) {
    running.current?.stop();
    saveLook(target);
    if (reduceMotion) return show(target);

    const from = current.current;
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    running.current = animate(0, 1, {
      type: "spring",
      duration: 0.9,
      bounce: 0.35,
      onUpdate: (t) =>
        show({
          // The spring overshoots, so keep values inside their range.
          weight: Math.min(900, Math.max(200, mix(from.weight, target.weight, t))),
          corner: Math.max(0, mix(from.corner, target.corner, t)),
          palette: target.palette,
        }),
      onComplete: () => show(target),
    });
  }

  function set(change: Partial<Look>) {
    running.current?.stop();
    const next = { ...current.current, ...change };
    show(next);
    saveLook(next);
  }

  function shuffle() {
    const step = 1 + Math.floor(Math.random() * (paletteCount - 1));
    springTo({
      weight: between(limits.weight),
      corner: between(limits.corner),
      palette: (current.current.palette + step) % paletteCount,
    });
  }

  useEffect(() => {
    const saved = loadLook();
    // Reading storage must wait for the browser, so state is set after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) show(saved);
    return () => running.current?.stop();
  }, []);

  return (
    <section
      aria-label={text.title}
      className="rounded-token bg-ink p-5 text-white sm:p-7"
    >
      <h2 className="text-lg font-bold">{text.title}</h2>
      <div className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-w`}>{text.weight}</label>
          <input
            id={`${id}-w`}
            type="range"
            className="slider block"
            min={limits.weight[0]}
            max={limits.weight[1]}
            value={Math.round(look.weight)}
            onChange={(e) => set({ weight: Number(e.target.value) })}
          />
        </div>
        <div>
          <label htmlFor={`${id}-c`}>{text.corners}</label>
          <input
            id={`${id}-c`}
            type="range"
            className="slider block"
            min={limits.corner[0]}
            max={limits.corner[1]}
            value={Math.round(look.corner)}
            onChange={(e) => set({ corner: Number(e.target.value) })}
          />
        </div>
        <fieldset>
          <legend>{text.colour}</legend>
          <div className="mt-1 flex gap-3">
            {text.palettes.map((name, i) => (
              <label key={name} className="cursor-pointer">
                <input
                  type="radio"
                  name={`${id}-p`}
                  className="peer sr-only"
                  checked={look.palette === i}
                  onChange={() => set({ palette: i })}
                />
                <span className="sr-only">{name}</span>
                <span
                  aria-hidden
                  className="block size-11 rounded-token-sm ring-white ring-offset-3 ring-offset-ink peer-checked:ring-3 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-white"
                  style={{ background: swatches[i] }}
                />
              </label>
            ))}
          </div>
        </fieldset>
        <button
          type="button"
          onClick={shuffle}
          className="min-h-12 cursor-pointer self-end rounded-token-sm bg-pop px-6 py-2 font-bold text-ink active:scale-95"
        >
          {text.shuffle}
        </button>
      </div>
    </section>
  );
}

// Base and pop of each palette in globals.css.
const swatches = [
  "linear-gradient(135deg, #ff9ec7 50%, #ffc21a 50%)",
  "linear-gradient(135deg, #7cc4ff 50%, #ff9a56 50%)",
  "linear-gradient(135deg, #ffd02e 50%, #ff8f73 50%)",
];
