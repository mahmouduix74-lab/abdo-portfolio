/** The visitor-adjustable look of the site, stored for the browser session. */
export type Look = { weight: number; corner: number; palette: number };

export const defaultLook: Look = { weight: 900, corner: 28, palette: 0 };
export const limits = { weight: [200, 900], corner: [0, 56] } as const;
export const paletteCount = 3;

const KEY = "look";

const clamp = (value: unknown, [min, max]: readonly [number, number]) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : null;

export function loadLook(): Look | null {
  try {
    const raw = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (!raw) return null;
    return {
      weight: clamp(raw.weight, limits.weight) ?? defaultLook.weight,
      corner: clamp(raw.corner, limits.corner) ?? defaultLook.corner,
      palette: Math.round(clamp(raw.palette, [0, paletteCount - 1]) ?? 0),
    };
  } catch {
    return null;
  }
}

export function saveLook(look: Look) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(look));
  } catch {
    // Storage can be blocked; the controls still work for this page.
  }
}

export function applyLook({ weight, corner, palette }: Look) {
  const root = document.documentElement;
  root.style.setProperty("--weight", String(Math.round(weight)));
  root.style.setProperty("--corner", String(corner));
  root.dataset.palette = String(palette);
}
