import Image from "next/image";
import type { Project } from "@/content/site";
import { Scene } from "./scene";

/** The project's poster, or its drawn stand-in. Fills a positioned parent. */
export function Visual({
  project,
  sizes = "100vw",
}: {
  project: Pick<Project, "poster" | "scene">;
  sizes?: string;
}) {
  if (project.poster) {
    return <Image src={project.poster} alt="" fill sizes={sizes} className="object-cover" />;
  }
  return <Scene name={project.scene} />;
}
