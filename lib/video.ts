export type VideoSource =
  | { kind: "file"; src: string }
  | { kind: "embed"; src: string };

/** Turns a normal YouTube, Vimeo or Google Drive share link into a playable source. */
export function resolveVideo(url: string): VideoSource {
  const youtube = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/,
  );
  if (youtube) {
    return { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?rel=0` };
  }

  // Unlisted Vimeo links carry a second path segment that the player needs as `h`.
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) {
    const hash = vimeo[2] ? `?h=${vimeo[2]}` : "";
    return { kind: "embed", src: `https://player.vimeo.com/video/${vimeo[1]}${hash}` };
  }

  const drive = url.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (drive) {
    return { kind: "embed", src: `https://drive.google.com/file/d/${drive[1]}/preview` };
  }

  return { kind: "file", src: url };
}
