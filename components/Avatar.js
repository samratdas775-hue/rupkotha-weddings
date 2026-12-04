import { initials, hashHue } from "@/lib/format";

const PALETTES = [
  ["#7b1e3c", "#a13a5c"],
  ["#56122a", "#7b1e3c"],
  ["#8a5a1f", "#c9a227"],
  ["#3d6b52", "#5c9070"],
  ["#4a3b6b", "#6f5b96"],
  ["#8c3b2f", "#b5624f"],
  ["#2f5061", "#4c7c93"],
  ["#6d2f5f", "#9a5489"],
];

/**
 * Elegant profile avatar — uploaded photo when available, otherwise a
 * deterministic gradient monogram (stable per name).
 */
export default function Avatar({ name = "", hue, photo, size = 56, premium = false, className = "" }) {
  const h = hue ?? hashHue(name);
  const palette = PALETTES[Math.abs(h) % PALETTES.length];
  const text = initials(name);
  const fontSize = Math.max(11, Math.round(size * 0.36));

  if (photo) {
    return (
      <span
        className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full ${className}`}
        style={{
          width: size,
          height: size,
          boxShadow: premium
            ? "0 0 0 2.5px #fdf9f3, 0 0 0 4.5px #c9a227"
            : "0 0 0 2px rgba(255,255,255,0.85)",
        }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/api/media/${photo}`}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(140deg, ${palette[0]}, ${palette[1]})`,
        boxShadow: premium
          ? "0 0 0 2.5px #fdf9f3, 0 0 0 4.5px #c9a227"
          : "0 0 0 2px rgba(255,255,255,0.85)",
      }}
      aria-hidden="true"
    >
      <span
        className="font-display font-semibold tracking-wide text-white/95"
        style={{ fontSize }}
      >
        {text}
      </span>
      {/* tiny decorative arc */}
      <svg
        className="pointer-events-none absolute inset-0 opacity-30"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M0 78 Q50 58 100 78 L100 100 L0 100 Z"
          fill="rgba(255,255,255,0.35)"
        />
      </svg>
    </span>
  );
}
