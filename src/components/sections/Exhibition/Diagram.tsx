import type { Subject } from "@/data/content";

/**
 * Celestial line diagrams, one per subject. Pure geometry built from the
 * brand mark's vocabulary (circle, horizon, point of light) — no clipart.
 * Every stroked path carries pathLength=1 so it can be drawn on scroll.
 */
export default function Diagram({ kind, className }: { kind: Subject["diagram"]; className?: string }) {
  const p = { pathLength: 1, "data-draw": "" } as const;
  const star = (x: number, y: number, r: number) =>
    `M${x} ${y - r}l${r * 0.18} ${r * 0.82} ${r * 0.82} ${r * 0.18}-${r * 0.82} ${r * 0.18}-${r * 0.18} ${r * 0.82}-${r * 0.18}-${r * 0.82}-${r * 0.82}-${r * 0.18} ${r * 0.82}-${r * 0.18}z`;

  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      <circle cx="100" cy="100" r="88" opacity="0.35" {...p} />
      {kind === "point" && (
        <>
          {[18, 34, 52, 70].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} opacity={0.6 - r / 160} strokeDasharray={r > 40 ? "1 3" : undefined} />
          ))}
          <path d={star(100, 100, 11)} fill="currentColor" stroke="none" data-fade="" />
        </>
      )}
      {kind === "horizon" && (
        <>
          <path d="M6 118h188" {...p} />
          <path d="M30 118a70 70 0 0 1 140 0" opacity="0.5" {...p} />
          <path d="M52 118a48 48 0 0 1 96 0" opacity="0.35" {...p} />
          <circle cx="76" cy="78" r="9" {...p} />
          <circle cx="128" cy="66" r="5" {...p} />
          <path d={star(100, 44, 5)} fill="currentColor" stroke="none" data-fade="" />
        </>
      )}
      {kind === "waters" && (
        <>
          <path d="M12 100h176" {...p} />
          {[62, 74, 86].map((y) => (
            <path key={y} d={`M${24 + (y - 62)} ${y}q14-6 28 0t28 0 28 0 28 0 28 0`} opacity={0.4 + (y - 62) / 60} {...p} />
          ))}
          {[114, 126, 138].map((y) => (
            <path key={y} d={`M${24 + (138 - y)} ${y}q14 6 28 0t28 0 28 0 28 0 28 0`} opacity={0.4 + (138 - y) / 60} {...p} />
          ))}
        </>
      )}
      {kind === "divide" && (
        <>
          <path d="M100 12v176" {...p} />
          <path d="M100 30a70 70 0 0 0 0 140z" fill="currentColor" fillOpacity="0.14" {...p} />
          <path d="M100 30a70 70 0 0 1 0 140" opacity="0.5" strokeDasharray="1 3" />
          <path d={star(64, 100, 9)} fill="currentColor" stroke="none" data-fade="" />
        </>
      )}
      {kind === "matter" && (
        <>
          <circle cx="80" cy="96" r="42" opacity="0.7" {...p} />
          <circle cx="122" cy="106" r="42" opacity="0.7" strokeDasharray="1 3" />
          {[
            [62, 80], [74, 110], [88, 86], [58, 104], [92, 118], [70, 94],
          ].map(([x, y]) => (
            <circle key={`a${x}${y}`} cx={x} cy={y} r="2.2" fill="currentColor" stroke="none" data-fade="" />
          ))}
          {[
            [130, 88], [146, 112], [118, 124], [138, 98], [152, 92], [126, 108],
          ].map(([x, y]) => (
            <circle key={`b${x}${y}`} cx={x} cy={y} r="2.6" strokeWidth="0.8" data-fade="" />
          ))}
        </>
      )}
      {kind === "triad" && (
        <>
          <circle cx="100" cy="76" r="36" {...p} />
          <circle cx="78" cy="114" r="36" {...p} />
          <circle cx="122" cy="114" r="36" {...p} />
          <text x="100" y="62" textAnchor="middle" fill="currentColor" stroke="none" fontSize="7.5" letterSpacing="2" data-fade="">
            SPIRIT
          </text>
          <text x="66" y="128" textAnchor="middle" fill="currentColor" stroke="none" fontSize="7.5" letterSpacing="2" data-fade="">
            BODY
          </text>
          <text x="134" y="128" textAnchor="middle" fill="currentColor" stroke="none" fontSize="7.5" letterSpacing="2" data-fade="">
            SOUL
          </text>
        </>
      )}
      {kind === "orbit" && (
        <>
          <ellipse cx="100" cy="100" rx="78" ry="30" {...p} />
          <ellipse cx="100" cy="100" rx="78" ry="30" transform="rotate(60 100 100)" opacity="0.6" {...p} />
          <ellipse cx="100" cy="100" rx="78" ry="30" transform="rotate(-60 100 100)" opacity="0.6" {...p} />
          <path d={star(100, 100, 10)} fill="currentColor" stroke="none" data-fade="" />
          <circle cx="178" cy="100" r="3" fill="currentColor" stroke="none" data-fade="" />
        </>
      )}
    </svg>
  );
}
