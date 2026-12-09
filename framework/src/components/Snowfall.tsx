import { useMemo } from "react";
import type { CSSProperties } from "react";

type SnowStyle = CSSProperties &
  Record<"--snow-x" | "--snow-size" | "--snow-duration" | "--snow-delay", string>;

export function Snowfall({ enabled }: { enabled: boolean }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        style: {
          "--snow-x": `${(index * 41) % 100}%`,
          "--snow-size": `${2 + (index % 4)}px`,
          "--snow-duration": `${7 + (index % 6)}s`,
          "--snow-delay": `${-index * 0.45}s`,
        } as SnowStyle,
      })),
    [],
  );

  return (
    <div className={`snowfall${enabled ? " is-active" : ""}`} aria-hidden="true">
      {flakes.map((flake) => (
        <span key={flake.id} style={flake.style} />
      ))}
    </div>
  );
}
