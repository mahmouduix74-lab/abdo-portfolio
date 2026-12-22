import type { ProjectSlug } from "@/content/types";

/*
 * Placeholder artwork, drawn with the site's own colours and corners so it
 * answers the hero controls. Replace with real screens via next/image.
 * Sizes use cqw so each drawing scales with its frame.
 */
const round = (n: number) => ({ borderRadius: `calc(var(--r) * ${n})` });

function Grocery() {
  const items = ["bg-pop", "bg-alt", "bg-brand", "bg-alt", "bg-brand", "bg-pop"];
  return (
    <div className="absolute inset-x-[12cqw] top-[9cqw] grid grid-cols-3 gap-[2.5cqw]">
      {items.map((colour, i) => (
        <div
          key={i}
          className="grid aspect-square place-items-center bg-white"
          style={round(1)}
        >
          <div
            className={`${colour} ${i % 2 ? "h-[14cqw] w-[9cqw]" : "size-[12cqw]"}`}
            style={i % 2 ? round(0.7) : { borderRadius: "50%" }}
          />
        </div>
      ))}
    </div>
  );
}

function Clinic() {
  return (
    <div
      className="absolute inset-[9cqw] grid grid-cols-5 grid-rows-4 gap-[2cqw]"
    >
      {Array.from({ length: 17 }, (_, i) => (
        <div
          key={i}
          className={
            i === 6 ? "col-span-2 row-span-2 bg-ink" : "bg-white"
          }
          style={round(i === 6 ? 1 : 0.5)}
        />
      ))}
    </div>
  );
}

function Transit() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div
        className="flex h-[36cqw] w-[70cqw] -rotate-6 bg-white"
        style={round(1.2)}
      >
        <div className="relative flex-1">
          <div className="absolute inset-x-[8cqw] top-1/2 h-[3cqw] -translate-y-1/2 bg-ink" />
          <div className="absolute inset-x-[5cqw] top-1/2 flex -translate-y-1/2 justify-between">
            {["bg-pop", "bg-brand", "bg-alt"].map((colour) => (
              <div
                key={colour}
                className={`${colour} size-[10cqw] border-[2cqw] border-ink`}
                style={round(0.8)}
              />
            ))}
          </div>
        </div>
        <div className="w-[18cqw] border-s-[1cqw] border-dashed border-ink" />
      </div>
    </div>
  );
}

const art: Record<ProjectSlug, { colour: string; Drawing: () => React.ReactNode }> = {
  grocery: { colour: "bg-ink", Drawing: Grocery },
  clinic: { colour: "bg-alt", Drawing: Clinic },
  transit: { colour: "bg-pop", Drawing: Transit },
};

export function ProjectArt({
  slug,
  className = "",
}: {
  slug: ProjectSlug;
  className?: string;
}) {
  const { colour, Drawing } = art[slug];
  return (
    <div
      aria-hidden
      className={`@container relative overflow-hidden rounded-token ${colour} ${className}`}
    >
      <Drawing />
    </div>
  );
}
