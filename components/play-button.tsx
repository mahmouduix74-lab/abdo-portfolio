export function PlayButton({
  playing,
  onClick,
  labels,
}: {
  playing: boolean;
  onClick: () => void;
  labels: { play: string; pause: string };
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={playing ? labels.pause : labels.play}
      className="grid size-12 shrink-0 place-items-center bg-paper text-pit hover:bg-mango"
    >
      <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
        <path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4v16l13-8z"} />
      </svg>
    </button>
  );
}
