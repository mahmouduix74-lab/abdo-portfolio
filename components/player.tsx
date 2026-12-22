import { resolveVideo } from "@/lib/video";

export function Player({ url, title, autoPlay = false }: { url: string; title: string; autoPlay?: boolean }) {
  const source = resolveVideo(url);
  if (source.kind === "file") {
    return <video src={source.src} controls playsInline autoPlay={autoPlay} className="absolute inset-0 size-full bg-pit" />;
  }
  return (
    <iframe
      src={source.src}
      title={title}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
      className="absolute inset-0 size-full"
    />
  );
}
