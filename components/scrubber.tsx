"use client";

import { useMotionValueEvent, type MotionValue } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Drag surface with a real range input behind it for keyboard and screen readers.
 * Always left to right, like the timeline in every editing app, Arabic included.
 */
export function Scrubber({
  value,
  onSeek,
  label,
  valueText,
  className = "",
  children,
}: {
  value: MotionValue<number>;
  onSeek: (value: number) => void;
  label: string;
  valueText?: string;
  className?: string;
  children: ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);

  useMotionValueEvent(value, "change", (v) => {
    if (input.current) input.current.value = String(v);
  });

  const seek = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    onSeek(Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)));
  };

  return (
    <div
      dir="ltr"
      className={`relative cursor-ew-resize touch-pan-y select-none has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-mango ${className}`}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        seek(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) seek(event);
      }}
    >
      {children}
      <input
        ref={input}
        type="range"
        min={0}
        max={1}
        step={0.01}
        defaultValue={value.get()}
        aria-label={label}
        aria-valuetext={valueText}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="pointer-events-none absolute inset-0 size-full opacity-0"
      />
    </div>
  );
}
