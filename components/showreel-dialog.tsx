"use client";

import { useRef, useState } from "react";
import { Player } from "./player";

export function ShowreelDialog({ url, labels }: { url: string; labels: { watchShowreel: string; close: string } }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // The player only exists while open, so closing also stops the sound.
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="min-h-12 bg-paper px-5 font-semibold text-pit hover:bg-mango"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {labels.watchShowreel}
      </button>
      <dialog
        ref={dialog}
        aria-label={labels.watchShowreel}
        onClose={() => setOpen(false)}
        className="m-auto w-[min(92vw,calc(85svh*16/9))] max-w-none bg-transparent text-paper backdrop:bg-pit/95"
      >
        <button type="button" className="min-h-12 px-2 text-link" onClick={() => dialog.current?.close()}>
          {labels.close}
        </button>
        <div className="relative aspect-video">
          {open && <Player url={url} title={labels.watchShowreel} autoPlay />}
        </div>
      </dialog>
    </>
  );
}
