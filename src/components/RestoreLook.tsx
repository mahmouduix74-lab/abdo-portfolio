"use client";

import { useLayoutEffect } from "react";
import { applyLook, loadLook } from "@/lib/look";

/** Keeps the chosen look when moving between pages and languages. */
export function RestoreLook() {
  useLayoutEffect(() => {
    const look = loadLook();
    if (look) applyLook(look);
  }, []);
  return null;
}
