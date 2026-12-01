// Plain (server-safe) brand types and helpers. The React context lives in
// brand.tsx, which re-exports everything here.

export type Brand = {
  name: string;
  slug: string;
  logoUrl?: string | null;
  primary: string; // company brand colour (hex)
  secondary: string;
  closedAt?: string | null; // set when the company closed its account
};

export const DEFAULT_BRAND: Brand = {
  name: "Your company",
  slug: "",
  logoUrl: null,
  primary: "#0D1E56",
  secondary: "#9FB8CF",
};

/** "#abc" / "#aabbcc" -> [r,g,b]; falls back to brand navy on bad input. */
function toRgb(hex: string): [number, number, number] {
  let h = (hex || "").replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  if (h.length !== 6 || Number.isNaN(n)) return [13, 30, 86];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Brand colour at a given opacity, for soft tints and glows. */
export function tint(hex: string, alpha: number) {
  const [r, g, b] = toRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Black or white, whichever reads better on the given colour. */
export function onColor(hex: string) {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.45 ? "#111827" : "#ffffff";
}

export function initials(name: string) {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase())
      .join("") || "?"
  );
}
