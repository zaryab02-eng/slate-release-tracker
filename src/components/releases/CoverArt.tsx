import { useId } from "react";
import type { Release } from "../../types";

const palettes = [
  ["#171334", "#8a5a9e", "#f2b866"],
  ["#07252e", "#2f7f7a", "#e9d8a6"],
  ["#2a0f1f", "#a8485c", "#f5c9a1"],
  ["#0e1a38", "#4a67a8", "#e7b0bd"],
];

export default function CoverArt({
  release,
  className = "",
}: {
  release: Release;
  className?: string;
}) {
  const id = useId().replace(/[^\w-]/g, "");
  const artwork =
    release.image ??
    (/^s[1-5]$/.test(release.id) ? `/covers/${release.id}.webp` : undefined);
  if (artwork)
    return (
      <img
        src={artwork}
        style={{
          objectPosition:
            release.id === "s3" && !release.image ? "70% center" : "center",
        }}
        alt=""
        draggable={false}
        className={`object-cover ${className}`}
      />
    );

  const seed = [...release.title].reduce((n, c) => n + c.charCodeAt(0), 0);
  const [dark, mid, light] = palettes[seed % palettes.length];
  const x = 35 + (seed % 36);

  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dark} />
          <stop offset="1" stopColor={mid} />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={light} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}n`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.4"
            numOctaves="2"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}s)`} />
      <circle cx={x} cy="44" r="42" fill={`url(#${id}g)`} />
      {release.type === "Song" ? (
        [12, 19, 26, 33, 40, 47].map((r) => (
          <circle
            key={r}
            cx={x}
            cy="50"
            r={r}
            fill="none"
            stroke={light}
            strokeWidth="0.6"
            opacity={1 - r / 55}
          />
        ))
      ) : (
        <>
          <circle cx={x} cy="48" r="13" fill={light} />
          <path d="M0 64 Q22 50 46 62 T100 54 V100 H0Z" fill={mid} />
          <path d="M0 76 Q35 60 62 76 T100 72 V100 H0Z" fill={dark} />
        </>
      )}
      <rect width="100" height="100" filter={`url(#${id}n)`} opacity="0.13" />
    </svg>
  );
}
