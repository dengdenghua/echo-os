import { memo, useId, type ReactNode } from "react";
import type { EchoGlassIconId } from "./echo-glass-icons";

/**
 * Echo OS icon family — macOS 26 Tahoe squircles (`variant="square"`) and
 * tvOS 26 widescreen 3-layer parallax cards (`variant="tv"`, 5:3).
 *
 * Every icon is composed from closed sculptural contours (never double-stroked
 * center wires) arranged across three depth planes (`back`, `mid`, `front`):
 * - Dual-shadow ambient + contact elevation gives tactile Apple physicality.
 * - Clipped top-edge inner specular rims catch overhead studio light cleanly.
 * - On TV (`variant="tv"`), `.tv-layer-back`, `.tv-layer-mid`, and
 *   `.tv-layer-front` shift at distinct parallax depths as focus tilts.
 */

type Stops = readonly [string, string] | readonly [string, string, string];
type Depth = "back" | "mid" | "front";

interface ShapeLayer {
  d: string;
  depth?: Depth;
  /** glass = pearl white glass; tint = colored glass with specular rim; flat = pure fill/stroke. */
  kind: "glass" | "tint" | "flat";
  colors?: Stops;
  /** Optional stroke width (used only for flat technical hairlines/waves, never center-wired). */
  stroke?: number;
  opacity?: number;
  transform?: string;
  glow?: boolean;
  evenodd?: boolean;
}

interface IconSpec {
  /** Square background gradient (top -> mid -> bottom); omitted for freestanding Dock Trash. */
  bg?: Stops;
  /** Optional richer/darker studio backdrop override specifically for 5:3 TV cards. */
  tvBg?: Stops;
  /** Subtle ambient glow color in the center-bottom of the studio plate. */
  ambient?: string;
  layers: ShapeLayer[];
  /** Optional wrapper class around a slice of layers (e.g. `.mac-trash-contents`). */
  group?: { from: number; to: number; className: string };
}

const PEARL_GLASS: Stops = ["#FFFFFF", "#F6F9FD", "#E2EAF5"];

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

const ring = (cx: number, cy: number, rOuter: number, rInner: number) =>
  `${circle(cx, cy, rOuter)}${circle(cx, cy, rInner)}`;

/** Exact closed rounded-capsule contour between (x1,y1) and (x2,y2) of radius r. */
function capsule(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  r: number,
): string {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * r;
  const ny = (dx / len) * r;
  const f = (n: number) => n.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}A${f(r)} ${f(r)} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}A${f(r)} ${f(r)} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)}Z`;
}

/** Exact isometric rounded diamond centered at (cx, cy) with half-diagonals rx, ry. */
function diamond(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  cr: number,
): string {
  const len = Math.hypot(rx, ry);
  const t = Math.min(0.42, cr / len);
  const V: Array<[number, number]> = [
    [cx, cy - ry],
    [cx + rx, cy],
    [cx, cy + ry],
    [cx - rx, cy],
  ];
  const lerp = (
    a: [number, number],
    b: [number, number],
    k: number,
  ): [string, string] => [
    (a[0] + (b[0] - a[0]) * k).toFixed(2),
    (a[1] + (b[1] - a[1]) * k).toFixed(2),
  ];
  const segs: string[] = [];
  for (let i = 0; i < 4; i += 1) {
    const prev = V[(i + 3) % 4]!;
    const cur = V[i]!;
    const next = V[(i + 1) % 4]!;
    const [sx, sy] = lerp(cur, prev, t);
    const [ex, ey] = lerp(cur, next, t);
    segs.push(
      `${i === 0 ? "M" : "L"}${sx} ${sy}Q${cur[0]} ${cur[1]} ${ex} ${ey}`,
    );
  }
  return `${segs.join("")}Z`;
}

/** Precision Apple Settings 10-tooth gear with 3 inner hub spokes (evenodd). */
function settingsGearPath(cx: number, cy: number): string {
  const teeth = 10;
  const rOuter = 35.5;
  const rRoot = 28.8;
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step - Math.PI / 2;
    const seq: Array<[number, number]> = [
      [a - step * 0.31, rRoot],
      [a - step * 0.17, rOuter],
      [a + step * 0.17, rOuter],
      [a + step * 0.31, rRoot],
    ];
    for (const [ang, r] of seq) {
      pts.push(
        `${(cx + Math.cos(ang) * r).toFixed(2)} ${(cy + Math.sin(ang) * r).toFixed(2)}`,
      );
    }
  }
  const outerContour = `M${pts.join("L")}Z`;
  // Three rounded sector cutouts between r=11.5 and r=22.5 leave 3 radial spokes!
  const cutouts: string[] = [];
  const rIn = 11.8;
  const rOut = 22.2;
  for (let s = 0; s < 3; s += 1) {
    const a1 = (s * Math.PI * 2) / 3 - Math.PI / 2 + 0.24;
    const a2 = ((s + 1) * Math.PI * 2) / 3 - Math.PI / 2 - 0.24;
    const x1o = (cx + Math.cos(a1) * rOut).toFixed(2);
    const y1o = (cy + Math.sin(a1) * rOut).toFixed(2);
    const x2o = (cx + Math.cos(a2) * rOut).toFixed(2);
    const y2o = (cy + Math.sin(a2) * rOut).toFixed(2);
    const x2i = (cx + Math.cos(a2) * rIn).toFixed(2);
    const y2i = (cy + Math.sin(a2) * rIn).toFixed(2);
    const x1i = (cx + Math.cos(a1) * rIn).toFixed(2);
    const y1i = (cy + Math.sin(a1) * rIn).toFixed(2);
    cutouts.push(
      `M${x1o} ${y1o}A${rOut} ${rOut} 0 0 1 ${x2o} ${y2o}L${x2i} ${y2i}A${rIn} ${rIn} 0 0 0 ${x1i} ${y1i}Z`,
    );
  }
  return `${outerContour}${cutouts.join("")}${circle(cx, cy, 5.2)}`;
}

/** Closed stadium C-shell for the Echo brand mark (zero stroke artifacts). */
const ECHO_C_SHELL =
  "M67.5 22.5a6.5 6.5 0 0 1 0 13H45.5a14.5 14.5 0 0 0 0 29h22a6.5 6.5 0 0 1 0 13H45.5a27.5 27.5 0 0 1 0-55Z";

/** Closed rounded downward arrow for Downloads. */
const DOWNLOAD_ARROW =
  "M45.5 20a4.5 4.5 0 0 1 9 0v26.2l8.3-8.3a4.5 4.5 0 0 1 6.4 6.4l-16 16a4.5 4.5 0 0 1-6.4 0l-16-16a4.5 4.5 0 0 1 6.4-6.4l8.3 8.3Z";

/** Closed rounded tray U-bar for Downloads. */
const DOWNLOAD_TRAY = rr(24, 68, 52, 8.5, 4.25);

/** Closed loupe ring + angled handle for Search. */
const SEARCH_LOUPE_RING = ring(44, 44, 24.5, 15.2);
const SEARCH_HANDLE = capsule(58.5, 58.5, 76, 76, 5.2);

const COMPASS_TICKS = (() => {
  const out: string[] = [];
  for (let i = 0; i < 24; i += 1) {
    const a = (i * Math.PI) / 12;
    const r1 = 30.2;
    const r2 = i % 6 === 0 ? 25 : 27.2;
    out.push(
      `M${(50 + Math.cos(a) * r1).toFixed(2)} ${(50 + Math.sin(a) * r1).toFixed(2)}L${(50 + Math.cos(a) * r2).toFixed(2)} ${(50 + Math.sin(a) * r2).toFixed(2)}`,
    );
  }
  return out.join("");
})();

const PHOTO_PETALS: Array<Stops> = [
  ["#FFB340", "#FF8800"],
  ["#FFE352", "#F7B500"],
  ["#76E284", "#28BD4E"],
  ["#52DFD0", "#0FB3A2"],
  ["#64BEFF", "#1677F0"],
  ["#8D84FF", "#5442EB"],
  ["#D982FF", "#A43CE3"],
  ["#FF789B", "#EE3362"],
];

const LAUNCHPAD_TILES: Array<Stops> = [
  ["#FF7575", "#EB3442"],
  ["#FFB84D", "#F58200"],
  ["#FFE054", "#F0B400"],
  ["#68DF86", "#1EB04E"],
  ["#5CD6FF", "#109EE0"],
  ["#689EFF", "#245EF0"],
  ["#9E82FF", "#643EEB"],
  ["#FF7EC8", "#E03492"],
  ["#BAC2CE", "#7E8899"],
];

const GEAR_PATH = settingsGearPath(50, 50);

const ICONS: Record<EchoGlassIconId, IconSpec> = {
  "echo-brand": {
    bg: ["#4862FF", "#2838D6", "#131B82"],
    tvBg: ["#232E66", "#12183B", "#080C20"],
    ambient: "#38D6FF",
    layers: [
      {
        d: circle(66, 50, 22),
        depth: "back",
        kind: "flat",
        colors: ["rgba(86,226,255,0.36)", "rgba(86,226,255,0)"],
      },
      { d: ECHO_C_SHELL, depth: "mid", kind: "glass" },
      {
        d: circle(66.5, 50, 9.2),
        depth: "front",
        kind: "tint",
        colors: ["#EEFFFF", "#5CE1FF", "#0E8CE8"],
        glow: true,
      },
    ],
  },

  folder: {
    bg: ["#FFFFFF", "#F1F6FC", "#DCE7F5"],
    tvBg: ["#EBF4FF", "#CFE3FA", "#ADCBEF"],
    ambient: "#4DA6FF",
    layers: [
      {
        d: "M16 30a7 7 0 0 1 7-7h16.5a7 7 0 0 1 5.4 2.6l3.4 4.2H77a7 7 0 0 1 7 7V68a7 7 0 0 1-7 7H23a7 7 0 0 1-7-7Z",
        depth: "mid",
        kind: "tint",
        colors: ["#47AEFF", "#1D7DF2", "#0E5AC9"],
      },
      {
        d: rr(21, 31.5, 58, 16, 4.5),
        depth: "mid",
        kind: "glass",
      },
      {
        d: rr(15.5, 37.5, 69, 40.5, 8.5),
        depth: "front",
        kind: "tint",
        colors: ["#96E2FF", "#46B0FF", "#1B82F2"],
      },
      {
        d: rr(17, 38.5, 66, 3.2, 1.6),
        depth: "front",
        kind: "flat",
        colors: ["rgba(255,255,255,0.75)", "rgba(255,255,255,0.15)"],
      },
    ],
  },

  grid: {
    bg: ["#FFFFFF", "#F3F6FA", "#DFE5EE"],
    tvBg: ["#F7FAFF", "#E5ECF7", "#CDD8EA"],
    layers: LAUNCHPAD_TILES.map((colors, i) => ({
      d: rr(18 + (i % 3) * 23, 18 + Math.floor(i / 3) * 23, 18, 18, 5.2),
      depth: (i % 2 === 0 ? "front" : "mid") as Depth,
      kind: "tint" as const,
      colors,
    })),
  },

  bag: {
    bg: ["#5CC9FF", "#1E80F5", "#0B53CC"],
    ambient: "#7BE0FF",
    layers: [
      // Authentic App Store / Hub interlocking rounded glass triad ("A")
      {
        d: capsule(23, 60, 77, 60, 5),
        depth: "mid",
        kind: "glass",
      },
      {
        d: capsule(53.5, 22, 26, 71, 5),
        depth: "front",
        kind: "glass",
      },
      {
        d: capsule(46.5, 22, 74, 71, 5),
        depth: "front",
        kind: "glass",
      },
    ],
  },

  globe: {
    bg: ["#FFFFFF", "#F2F5FA", "#DCE3EE"],
    layers: [
      {
        d: circle(50, 50, 34.5),
        depth: "mid",
        kind: "tint",
        colors: ["#66D8FF", "#1A86FA", "#0957D0"],
      },
      {
        d: COMPASS_TICKS,
        depth: "mid",
        kind: "flat",
        colors: ["#FFFFFF", "#E3F1FF"],
        stroke: 1.5,
        opacity: 0.88,
      },
      {
        d: "M54.4 54.4L45.6 45.6L71.5 28.5Z",
        depth: "front",
        kind: "tint",
        colors: ["#FF786C", "#E62317"],
      },
      {
        d: "M45.6 45.6L54.4 54.4L28.5 71.5Z",
        depth: "front",
        kind: "glass",
      },
      {
        d: circle(50, 50, 3.2),
        depth: "front",
        kind: "flat",
        colors: ["#FFFFFF", "#CBD5E1"],
      },
    ],
  },

  flower: {
    bg: ["#FFFFFF", "#F3F6FA", "#E0E6EF"],
    layers: [
      ...PHOTO_PETALS.map((colors, i) => ({
        d: rr(42.8, 15.5, 14.4, 30.5, 7.2),
        depth: (i % 2 === 0 ? "front" : "mid") as Depth,
        kind: "tint" as const,
        colors,
        opacity: 0.85,
        transform: `rotate(${i * 45} 50 50)`,
      })),
      {
        d: circle(50, 50, 5.2),
        depth: "front",
        kind: "flat",
        colors: ["#FFFFFF", "#F1F5F9"],
        opacity: 0.92,
      },
    ],
  },

  phone: {
    // Authentic macOS Sequoia / Tahoe iPhone Mirroring icon!
    bg: ["#FFFFFF", "#EFF4FB", "#DAE4F2"],
    ambient: "#688BFF",
    layers: [
      {
        d: ring(50, 50, 37, 35.2),
        depth: "back",
        kind: "flat",
        colors: ["rgba(76,126,245,0.22)", "rgba(76,126,245,0.06)"],
        evenodd: true,
      },
      {
        d: rr(28.5, 14, 43, 72, 10.5),
        depth: "mid",
        kind: "tint",
        colors: ["#38404E", "#1D222B", "#101318"],
      },
      {
        d: rr(32, 17.5, 36, 65, 7.5),
        depth: "front",
        kind: "tint",
        colors: ["#6CE5FF", "#5B7CFA", "#EC5FA9"],
      },
      {
        d: "M32 58C40 49 52 63 68 50v25a7.5 7.5 0 0 1-7.5 7.5h-21A7.5 7.5 0 0 1 32 75Z",
        depth: "front",
        kind: "flat",
        colors: ["rgba(255,255,255,0.42)", "rgba(30,58,138,0.35)"],
      },
      {
        d: rr(43.5, 20.5, 13, 3.6, 1.8),
        depth: "front",
        kind: "flat",
        colors: ["#0F1319", "#0F1319"],
      },
      {
        d: rr(42, 78, 16, 2, 1),
        depth: "front",
        kind: "flat",
        colors: ["rgba(255,255,255,0.8)", "rgba(255,255,255,0.8)"],
      },
    ],
  },

  database: {
    bg: ["#FFFFFF", "#F2F5FA", "#DCE3EE"],
    layers: [
      {
        d: rr(20, 61.5, 60, 16, 6.5),
        depth: "mid",
        kind: "tint",
        colors: ["#388BFF", "#1354D8"],
      },
      {
        d: rr(20, 42.5, 60, 16, 6.5),
        depth: "mid",
        kind: "tint",
        colors: ["#55A6FF", "#2370EC"],
      },
      {
        d: rr(20, 23.5, 60, 16, 6.5),
        depth: "front",
        kind: "tint",
        colors: ["#7BC4FF", "#388AF7"],
      },
      {
        d: `${circle(30.5, 31.5, 2.5)}${circle(30.5, 50.5, 2.5)}${circle(30.5, 69.5, 2.5)}`,
        depth: "front",
        kind: "flat",
        colors: ["#B8FFF0", "#64F5D2"],
      },
      {
        d: `${rr(39, 29.9, 29, 3.2, 1.6)}${rr(39, 48.9, 29, 3.2, 1.6)}${rr(39, 67.9, 29, 3.2, 1.6)}`,
        depth: "front",
        kind: "flat",
        colors: ["rgba(255,255,255,0.85)", "rgba(255,255,255,0.65)"],
      },
    ],
  },

  checklist: {
    bg: ["#FFFFFF", "#F2F5FA", "#DEE4EE"],
    layers: [
      {
        d: circle(29.5, 30, 7.5),
        depth: "front",
        kind: "tint",
        colors: ["#5AAEFF", "#0C72F2"],
      },
      {
        d: circle(29.5, 50, 7.5),
        depth: "front",
        kind: "tint",
        colors: ["#FFBC47", "#F28500"],
      },
      {
        d: circle(29.5, 70, 7.5),
        depth: "front",
        kind: "tint",
        colors: ["#5EE088", "#1DB552"],
      },
      {
        d: "M26.2 30.2l2.3 2.3 4.5-4.7M26.2 50.2l2.3 2.3 4.5-4.7M26.2 70.2l2.3 2.3 4.5-4.7",
        depth: "front",
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
        stroke: 2.3,
      },
      {
        d: `${rr(43.5, 27, 36.5, 6, 3)}${rr(43.5, 47, 30, 6, 3)}${rr(43.5, 67, 33.5, 6, 3)}`,
        depth: "mid",
        kind: "tint",
        colors: ["#CFD6E2", "#B2BCCB"],
      },
    ],
  },

  shield: {
    bg: ["#FFD559", "#FF9E1B", "#E36A00"],
    layers: [
      {
        d: "M50 15.5L77.5 26v21c0 17.6-11.7 30.5-27.5 37.5C34.2 77.5 22.5 64.6 22.5 47V26Z",
        depth: "mid",
        kind: "glass",
      },
      {
        d: "M50 15.5L77.5 26v21c0 17.6-11.7 30.5-27.5 37.5Z",
        depth: "mid",
        kind: "flat",
        colors: ["rgba(255,255,255,0.45)", "rgba(226,232,240,0.28)"],
      },
      {
        d: "M37.5 49.8l8.8 8.8 17.2-17.6",
        depth: "front",
        kind: "flat",
        colors: ["#F58400", "#D96200"],
        stroke: 6.8,
      },
    ],
  },

  pulse: {
    bg: ["#323741", "#181B21", "#0B0D10"],
    ambient: "#28DF88",
    layers: [
      {
        d: "M14 30H86M14 50H86M14 70H86M30 14V86M50 14V86M70 14V86",
        depth: "back",
        kind: "flat",
        colors: ["#64F5B0", "#64F5B0"],
        stroke: 1,
        opacity: 0.1,
      },
      {
        d: "M14 54H31l8.5-25L51 74l9-34 7 14H86",
        depth: "front",
        kind: "flat",
        colors: ["#A8FFD2", "#2AE088", "#10B566"],
        stroke: 5.5,
        glow: true,
      },
    ],
  },

  gear: {
    bg: ["#F5F7FA", "#D6DCE5", "#ABB3C0"],
    tvBg: ["#EEF2F7", "#CFD7E3", "#A4AEBE"],
    layers: [
      {
        d: circle(50, 50, 31),
        depth: "mid",
        kind: "tint",
        colors: ["#323844", "#1C2028"],
      },
      {
        d: GEAR_PATH,
        depth: "front",
        kind: "tint",
        colors: ["#FFFFFF", "#D8DEE8", "#9DA6B6"],
        evenodd: true,
      },
    ],
  },

  downloads: {
    bg: ["#6BD0FF", "#2282F5", "#0C58D4"],
    ambient: "#85E3FF",
    layers: [
      { d: DOWNLOAD_TRAY, depth: "mid", kind: "glass", opacity: 0.9 },
      { d: DOWNLOAD_ARROW, depth: "front", kind: "glass" },
    ],
  },

  trash: {
    layers: [
      {
        d: "M27 29.5h46L68.4 82a5.2 5.2 0 0 1-5.2 4.8H36.8A5.2 5.2 0 0 1 31.6 82Z",
        depth: "mid",
        kind: "tint",
        colors: [
          "rgba(248,251,255,0.95)",
          "rgba(222,230,242,0.88)",
          "rgba(188,200,218,0.92)",
        ],
      },
      {
        d: "M39.5 38l1.5 40.5M50 38v40.5M60.5 38L59 78.5",
        depth: "front",
        kind: "flat",
        colors: ["#8F9DB2", "#75859C"],
        stroke: 2.3,
        opacity: 0.72,
      },
      { d: rr(23.5, 22.5, 53, 7.5, 3.75), depth: "front", kind: "glass" },
      {
        d: rr(41.5, 17, 17, 5.8, 2.9),
        depth: "front",
        kind: "tint",
        colors: ["#EDF2F8", "#B5C1D2"],
      },
    ],
  },

  "trash-full": {
    layers: [
      {
        d: rr(32, 18, 16, 18, 3),
        depth: "mid",
        kind: "glass",
        transform: "rotate(-14 40 27)",
      },
      {
        d: rr(45, 15.5, 17, 19, 3),
        depth: "mid",
        kind: "glass",
        transform: "rotate(10 53 25)",
      },
      {
        d: rr(54, 20, 14, 16, 3),
        depth: "mid",
        kind: "tint",
        colors: ["#F0F6FF", "#C4D7F2"],
        transform: "rotate(22 61 28)",
      },
      {
        d: "M27 32h46l-4.4 50a5.2 5.2 0 0 1-5.2 4.8H36.6a5.2 5.2 0 0 1-5.2-4.8Z",
        depth: "front",
        kind: "tint",
        colors: [
          "rgba(248,251,255,0.95)",
          "rgba(222,230,242,0.88)",
          "rgba(188,200,218,0.92)",
        ],
      },
      {
        d: "M39.5 40.5L41 78.5M50 40.5v38M60.5 40.5L59 78.5",
        depth: "front",
        kind: "flat",
        colors: ["#8F9DB2", "#75859C"],
        stroke: 2.3,
        opacity: 0.72,
      },
      { d: rr(24.5, 29.5, 51, 5.5, 2.75), depth: "front", kind: "glass" },
    ],
    group: { from: 0, to: 3, className: "mac-trash-contents" },
  },

  play: {
    bg: ["#FF6272", "#DF1E3E", "#8A0A22"],
    tvBg: ["#FF5468", "#C81434", "#590617"],
    ambient: "#FF8596",
    layers: [
      {
        d: ring(50, 50, 39, 37.5),
        depth: "back",
        kind: "flat",
        colors: ["rgba(255,255,255,0.2)", "rgba(255,255,255,0.04)"],
        evenodd: true,
      },
      {
        d: circle(50, 50, 29.5),
        depth: "mid",
        kind: "tint",
        colors: ["rgba(255,255,255,0.28)", "rgba(255,255,255,0.1)"],
      },
      {
        d: "M42 34.5c0-3.1 3.4-5 6-3.3l22.2 15.5c2.4 1.6 2.4 5 0 6.6L48 68.8c-2.6 1.7-6-.2-6-3.3Z",
        depth: "front",
        kind: "glass",
      },
    ],
  },

  book: {
    bg: ["#FFC95C", "#FF9316", "#D95600"],
    tvBg: ["#FFC14D", "#F2830D", "#B84300"],
    ambient: "#FFE299",
    layers: [
      // Hardcover spine & lower page stack
      {
        d: rr(16, 28, 68, 50, 6.5),
        depth: "mid",
        kind: "tint",
        colors: ["#B54200", "#7D2B00"],
        opacity: 0.55,
      },
      {
        d: "M18.5 31c10-2.2 21.8-.8 30.5 4.6v39.8c-8.7-5-20.5-6.2-30.5-4.2Z",
        depth: "front",
        kind: "tint",
        colors: ["#FFFFFF", "#EDF2F8", "#D8E1EE"],
      },
      {
        d: "M81.5 31c-10-2.2-21.8-.8-30.5 4.6v39.8c8.7-5 20.5-6.2 30.5-4.2Z",
        depth: "front",
        kind: "glass",
      },
      {
        d: "M63 30.2h6.5v22l-3.25-2.6-3.25 2.6Z",
        depth: "front",
        kind: "tint",
        colors: ["#FF6B6B", "#D92338"],
      },
    ],
  },

  monitor: {
    bg: ["#F5F7FA", "#DCE2EC", "#B8C2D1"],
    tvBg: ["#EEF3F9", "#CFD8E6", "#A6B3C6"],
    layers: [
      {
        d: "M43 66h14l3 10.5H40Z",
        depth: "mid",
        kind: "tint",
        colors: ["#B8C1CE", "#8993A2"],
      },
      {
        d: rr(31, 75, 38, 5, 2.5),
        depth: "mid",
        kind: "tint",
        colors: ["#D2D9E3", "#98A2B2"],
      },
      {
        d: rr(13.5, 18.5, 73, 49.5, 7.5),
        depth: "front",
        kind: "tint",
        colors: ["#323946", "#151920"],
      },
      {
        d: rr(17, 22, 66, 41.5, 4.2),
        depth: "front",
        kind: "tint",
        colors: ["#6FE0FF", "#228DFF", "#1254C7"],
      },
      {
        d: "M17 51c14-10 28 6 45-6 8-5.5 15-4 21-1v19.5H17Z",
        depth: "front",
        kind: "flat",
        colors: ["rgba(156,246,255,0.68)", "rgba(20,184,166,0.55)"],
      },
      {
        d: "M17 22h36L35 63.5H17Z",
        depth: "front",
        kind: "flat",
        colors: ["rgba(255,255,255,0.18)", "rgba(255,255,255,0)"],
      },
    ],
  },

  search: {
    bg: ["#63C9FF", "#1E7BF2", "#0B46B5"],
    tvBg: ["#3CA4FA", "#165FD0", "#092970"],
    ambient: "#7EE0FF",
    layers: [
      {
        d: ring(44, 44, 34, 32.5),
        depth: "back",
        kind: "flat",
        colors: ["rgba(255,255,255,0.18)", "rgba(255,255,255,0.03)"],
        evenodd: true,
      },
      {
        d: circle(44, 44, 19.5),
        depth: "mid",
        kind: "tint",
        colors: ["rgba(255,255,255,0.32)", "rgba(186,236,255,0.12)"],
      },
      {
        d: SEARCH_HANDLE,
        depth: "mid",
        kind: "glass",
      },
      {
        d: SEARCH_LOUPE_RING,
        depth: "front",
        kind: "glass",
        evenodd: true,
      },
    ],
  },

  "play-file": {
    bg: ["#62BEFF", "#2374F0", "#0E44AD"],
    tvBg: ["#3E9CF7", "#1958C9", "#0A286E"],
    ambient: "#72D4FF",
    layers: [
      {
        d: "M31 15h24l18 18v46a6.5 6.5 0 0 1-6.5 6.5h-35A6.5 6.5 0 0 1 25 79V21.5A6.5 6.5 0 0 1 31 15Z",
        depth: "mid",
        kind: "glass",
      },
      {
        d: "M55 15v12.5a5.5 5.5 0 0 0 5.5 5.5H73Z",
        depth: "mid",
        kind: "tint",
        colors: ["#D6E8FF", "#9EC5FF"],
      },
      {
        d: circle(49, 55, 13.5),
        depth: "front",
        kind: "tint",
        colors: ["#4BA6FF", "#1662E6"],
      },
      {
        d: "M45.5 49.2c0-1.4 1.6-2.2 2.8-1.4l8.6 5.8c1.1.7 1.1 2.1 0 2.8l-8.6 5.8c-1.2.8-2.8 0-2.8-1.4Z",
        depth: "front",
        kind: "glass",
      },
    ],
  },

  picture: {
    bg: ["#FFFFFF", "#F1F5FA", "#DCE3EE"],
    tvBg: ["#F7FAFF", "#E4ECF7", "#CBD7E8"],
    layers: [
      {
        d: rr(14, 18, 72, 64, 10),
        depth: "mid",
        kind: "glass",
      },
      {
        d: rr(18, 22, 64, 56, 7),
        depth: "mid",
        kind: "tint",
        colors: ["#5BC4FF", "#A8E4FF", "#FFE0A8"],
      },
      {
        d: circle(63.5, 35.5, 6.8),
        depth: "front",
        kind: "tint",
        colors: ["#FFF9C8", "#FFD24C"],
      },
      {
        d: "M18 65l20-20 16 15 11-10 17 16v5a7 7 0 0 1-7 7H25a7 7 0 0 1-7-7Z",
        depth: "front",
        kind: "tint",
        colors: ["#3E9BFF", "#1560D4"],
      },
      {
        d: "M18 69l18-16 20 17 26-10v11a7 7 0 0 1-7 7H25a7 7 0 0 1-7-7Z",
        depth: "front",
        kind: "tint",
        colors: ["#2ED4C4", "#0E8F8C"],
        opacity: 0.88,
      },
    ],
  },

  speaker: {
    bg: ["#3B4250", "#1E232B", "#0E1015"],
    tvBg: ["#2C3340", "#171B24", "#0A0D12"],
    ambient: "#45C8FF",
    layers: [
      {
        d: "M60.5 38a16 16 0 0 1 0 24",
        depth: "mid",
        kind: "flat",
        colors: ["#9AEBFF", "#2EB8F5"],
        stroke: 5,
      },
      {
        d: "M69.5 29.5a27.5 27.5 0 0 1 0 41",
        depth: "back",
        kind: "flat",
        colors: ["#9AEBFF", "#2EB8F5"],
        stroke: 5,
        opacity: 0.62,
      },
      {
        d: "M21 39.5h11.5L51 24v52L32.5 60.5H21a4.5 4.5 0 0 1-4.5-4.5V44a4.5 4.5 0 0 1 4.5-4.5Z",
        depth: "front",
        kind: "glass",
      },
    ],
  },

  puzzle: {
    // Apple Shortcuts / Extensions style centered overlapping Liquid Glass diamonds!
    bg: ["#8F72FF", "#5737E6", "#2E169E"],
    tvBg: ["#6445DC", "#3A20A3", "#190C59"],
    ambient: "#FF6E9C",
    layers: [
      {
        d: diamond(50, 58.5, 31, 20.5, 7.5),
        depth: "mid",
        kind: "tint",
        colors: ["#FF85A8", "#F23B70", "#C4164E"],
      },
      {
        d: diamond(50, 41.5, 31, 20.5, 7.5),
        depth: "front",
        kind: "tint",
        colors: ["#C4FAFF", "#47C8FF", "#167EEB"],
        opacity: 0.88,
      },
    ],
  },

  chat: {
    bg: ["#8378FF", "#5246F0", "#2B20B8"],
    ambient: "#6EE7FF",
    layers: [
      {
        d: "M33 19h34a13 13 0 0 1 13 13v22a13 13 0 0 1-13 13H45L29.5 78.5V67A13 13 0 0 1 20 54V32a13 13 0 0 1 13-13Z",
        depth: "mid",
        kind: "glass",
      },
      // Precision 4-point Apple Intelligence / Echo star inside bubble
      {
        d: "M50 29.5C51.6 38.4 54.6 41.4 63.5 43C54.6 44.6 51.6 47.6 50 56.5C48.4 47.6 45.4 44.6 36.5 43C45.4 41.4 48.4 38.4 50 29.5Z",
        depth: "front",
        kind: "tint",
        colors: ["#55D6FF", "#4E54F5", "#7B3FE8"],
      },
    ],
  },

  drive: {
    // Machined aluminum external SSD / Macintosh HD
    bg: ["#587396", "#314563", "#192538"],
    ambient: "#45E696",
    layers: [
      {
        d: rr(21, 17, 58, 66, 11),
        depth: "mid",
        kind: "tint",
        colors: ["#F8FAFC", "#D5DEE9", "#A3B0C2"],
      },
      {
        d: circle(50, 44, 16),
        depth: "front",
        kind: "tint",
        colors: ["#354152", "#1C232E"],
      },
      {
        d: circle(50, 44, 5.5),
        depth: "front",
        kind: "glass",
      },
      {
        d: rr(29, 70, 28, 3.6, 1.8),
        depth: "front",
        kind: "flat",
        colors: ["#7F8EA3", "#64748B"],
      },
      {
        d: circle(67, 71.8, 2.8),
        depth: "front",
        kind: "flat",
        colors: ["#7CFFB8", "#1ED66C"],
        glow: true,
      },
    ],
  },

  link: {
    bg: ["#4CE3CF", "#14A89E", "#086B6B"],
    layers: [
      {
        d: rr(14, 24, 52, 35, 5.5),
        depth: "mid",
        kind: "glass",
      },
      {
        d: rr(17.5, 27.5, 45, 28, 3),
        depth: "mid",
        kind: "tint",
        colors: ["#7CF5E6", "#169C96"],
      },
      { d: "M9 60.5h62l-3.5 4.5h-55Z", depth: "mid", kind: "glass" },
      {
        d: rr(61, 34, 24, 43, 6),
        depth: "front",
        kind: "tint",
        colors: ["#2C3542", "#141920"],
      },
      {
        d: rr(64, 37.5, 18, 36, 3.5),
        depth: "front",
        kind: "tint",
        colors: ["#9AF8FF", "#2FB8F5"],
      },
    ],
  },

  terminal: {
    bg: ["#4A4F5A", "#262A32", "#14171C"],
    layers: [
      {
        d: rr(12, 16, 76, 68, 12),
        depth: "mid",
        kind: "tint",
        colors: ["#1B1E24", "#0C0E12"],
      },
      {
        d: "M27 38.5l12 10.5-12 10.5",
        depth: "front",
        kind: "flat",
        colors: ["#FFFFFF", "#DCE4F0"],
        stroke: 5.5,
      },
      {
        d: rr(44, 57, 19, 5.2, 2.6),
        depth: "front",
        kind: "glass",
      },
    ],
  },

  kanban: {
    bg: ["#FFFFFF", "#F2F5FA", "#DCE3EE"],
    layers: [
      {
        d: rr(18.5, 21, 18, 56, 5.5),
        depth: "front",
        kind: "tint",
        colors: ["#5CA8FF", "#1B6CF0"],
      },
      {
        d: rr(41, 21, 18, 39, 5.5),
        depth: "mid",
        kind: "tint",
        colors: ["#FFBF4D", "#F28500"],
      },
      {
        d: rr(63.5, 21, 18, 48, 5.5),
        depth: "front",
        kind: "tint",
        colors: ["#64DF88", "#1DB252"],
      },
    ],
  },

  chart: {
    bg: ["#1A3858", "#0E2238", "#06111E"],
    ambient: "#34E08E",
    layers: [
      {
        d: "M16 74L34 57l14 6 18-23 18-11v53H16Z",
        depth: "mid",
        kind: "flat",
        colors: ["rgba(56,228,148,0.4)", "rgba(56,228,148,0)"],
      },
      {
        d: "M16 74L34 57l14 6 18-23 18-11",
        depth: "front",
        kind: "flat",
        colors: ["#AAFFD2", "#32DE8B"],
        stroke: 5.2,
        glow: true,
      },
    ],
  },

  pen: {
    bg: ["#FF80AB", "#F24472", "#D91B4B"],
    layers: [
      {
        d: "M50 15l21.5 35L60 73H40L28.5 50Z",
        depth: "front",
        kind: "glass",
      },
      {
        d: "M50 16v32",
        depth: "front",
        kind: "flat",
        colors: ["#F24472", "#C91844"],
        stroke: 3,
      },
      {
        d: circle(50, 51.5, 4.5),
        depth: "front",
        kind: "flat",
        colors: ["#F24472", "#C91844"],
      },
      { d: rr(37, 76.5, 26, 7.5, 3.5), depth: "mid", kind: "glass" },
    ],
  },

  quill: {
    bg: ["#FFD063", "#FFA324", "#E67500"],
    layers: [
      {
        d: "M78 18C54 20 32 38 24 66l-4 15.5 14-5.5c26-8 43-30 44-58Z",
        depth: "front",
        kind: "glass",
      },
      {
        d: "M31 70L63 36",
        depth: "front",
        kind: "flat",
        colors: ["#F08C14", "#CF6800"],
        stroke: 3,
      },
    ],
  },

  helix: {
    bg: ["#B08CFF", "#7C4DF2", "#5126CC"],
    layers: [
      {
        d: "M39 30h22M36 50h28M39 70h22",
        depth: "back",
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
        stroke: 3.2,
        opacity: 0.55,
      },
      {
        d: "M33 20c0 17 34 17 34 30s-34 13-34 30",
        depth: "front",
        kind: "flat",
        colors: ["#FFFFFF", "#E2E8F5"],
        stroke: 6.2,
      },
      {
        d: "M67 20c0 17-34 17-34 30s34 13 34 30",
        depth: "mid",
        kind: "flat",
        colors: ["#B0F2FF", "#4CCAF2"],
        stroke: 6.2,
      },
    ],
  },

  bolt: {
    bg: ["#FFE459", "#FFBD14", "#EB8800"],
    layers: [
      {
        d: "M56 14L25.5 54.5h22L42.5 86 74.5 44.5h-22Z",
        depth: "front",
        kind: "glass",
      },
    ],
  },

  people: {
    bg: ["#68C2FF", "#2880F5", "#1058D0"],
    layers: [
      { d: circle(63, 36, 10), depth: "mid", kind: "glass", opacity: 0.72 },
      {
        d: "M48 74c0-11.5 7-18 16-18s16 6.5 16 18Z",
        depth: "mid",
        kind: "glass",
        opacity: 0.72,
      },
      { d: circle(40, 38, 12.5), depth: "front", kind: "glass" },
      {
        d: "M19 78c0-13.5 9-20.5 21-20.5S61 64.5 61 78Z",
        depth: "front",
        kind: "glass",
      },
    ],
  },
};

function gradientStops(stops: Stops) {
  return stops.map((color, i) => (
    <stop
      key={i}
      offset={`${(i / (stops.length - 1)) * 100}%`}
      stopColor={color}
    />
  ));
}

export interface EchoAppIconProps {
  icon: EchoGlassIconId;
  /** `square` (100x100) for desktop surfaces; `tv` (160x96, 5:3) with 3-layer parallax groups. */
  variant?: "square" | "tv";
  className?: string;
}

export const EchoAppIcon = memo(function EchoAppIcon({
  icon,
  variant = "square",
  className,
}: EchoAppIconProps) {
  const uid = useId().replace(/:/g, "");
  const spec = ICONS[icon];
  const isTV = variant === "tv";
  const vbW = isTV ? 160 : 100;
  const vbH = isTV ? 96 : 100;
  const bgStops = (isTV && spec.tvBg) || spec.bg;

  const fSoft = `${uid}-s1`;
  const fTight = `${uid}-s2`;
  const fGlow = `${uid}-gl`;
  const rimLight = `${uid}-rl`;
  const rimEdge = `${uid}-re`;

  const renderShape = (layer: ShapeLayer, i: number): ReactNode => {
    const id = `${uid}-l${i}`;
    const body = `${id}-g`;
    const clip = `${id}-c`;
    const stops = layer.colors ?? PEARL_GLASS;
    const glassy = layer.kind !== "flat";
    const isStroke = layer.stroke !== undefined;
    const paint = (fill: string) =>
      isStroke
        ? {
            fill: "none",
            stroke: fill,
            strokeWidth: layer.stroke,
            strokeLinecap: "round" as const,
            strokeLinejoin: "round" as const,
          }
        : { fill };

    return (
      <g key={id} opacity={layer.opacity} transform={layer.transform}>
        <defs>
          <path
            id={id}
            d={layer.d}
            fillRule={layer.evenodd ? "evenodd" : undefined}
            clipRule={layer.evenodd ? "evenodd" : undefined}
          />
          <linearGradient
            id={body}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="14"
            x2="0"
            y2="86"
          >
            {gradientStops(stops)}
          </linearGradient>
          {glassy && !isStroke && (
            <clipPath id={clip}>
              <use href={`#${id}`} />
            </clipPath>
          )}
        </defs>
        {glassy && (
          <>
            <use
              href={`#${id}`}
              {...paint("#07152B")}
              opacity={0.2}
              filter={`url(#${fSoft})`}
              transform="translate(0 2.4)"
            />
            <use
              href={`#${id}`}
              {...paint("#07152B")}
              opacity={0.14}
              filter={`url(#${fTight})`}
              transform="translate(0 0.8)"
            />
          </>
        )}
        {layer.glow && (
          <use
            href={`#${id}`}
            {...paint(`url(#${body})`)}
            opacity={0.68}
            filter={`url(#${fGlow})`}
          />
        )}
        <use href={`#${id}`} {...paint(`url(#${body})`)} />
        {glassy && !isStroke && (
          <g clipPath={`url(#${clip})`}>
            <use
              href={`#${id}`}
              fill="none"
              stroke={`url(#${rimLight})`}
              strokeWidth={2.2}
            />
          </g>
        )}
      </g>
    );
  };

  let bodyNodes: ReactNode;
  if (isTV) {
    // Center the 100x100 artwork inside 160x96 and split into 3 parallax planes!
    const center = "translate(32 0) scale(0.96)";
    const backNodes = spec.layers
      .map((l, i) =>
        (l.depth ?? "front") === "back" ? renderShape(l, i) : null,
      )
      .filter(Boolean);
    const midNodes = spec.layers
      .map((l, i) =>
        (l.depth ?? "front") === "mid" ? renderShape(l, i) : null,
      )
      .filter(Boolean);
    const frontNodes = spec.layers
      .map((l, i) =>
        (l.depth ?? "front") === "front" ? renderShape(l, i) : null,
      )
      .filter(Boolean);

    bodyNodes = (
      <>
        <g className="tv-layer-back">
          {spec.ambient && (
            <ellipse
              cx="80"
              cy="78"
              rx="64"
              ry="34"
              fill={`url(#${uid}-amb)`}
            />
          )}
          <g transform={center}>{backNodes}</g>
        </g>
        <g className="tv-layer-mid">
          <g transform={center}>{midNodes}</g>
        </g>
        <g className="tv-layer-front">
          <g transform={center}>{frontNodes}</g>
        </g>
      </>
    );
  } else {
    const rendered = spec.layers.map((l, i) => renderShape(l, i));
    const grouped = spec.group
      ? [
          ...rendered.slice(0, spec.group.from),
          <g key="group" className={spec.group.className}>
            {rendered.slice(spec.group.from, spec.group.to)}
          </g>,
          ...rendered.slice(spec.group.to),
        ]
      : rendered;

    bodyNodes = bgStops ? (
      grouped
    ) : (
      <g transform="translate(50 54) scale(1.16) translate(-50 -54)">
        {grouped}
      </g>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      data-plate={bgStops ? "squircle" : "object"}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={fSoft} x="-30%" y="-30%" width="160%" height="165%">
          <feGaussianBlur stdDeviation="2.1" />
        </filter>
        <filter id={fTight} x="-20%" y="-20%" width="140%" height="145%">
          <feGaussianBlur stdDeviation="0.65" />
        </filter>
        <filter id={fGlow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <linearGradient
          id={rimLight}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="14"
          x2="0"
          y2="86"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.38" />
        </linearGradient>
        {bgStops && (
          <>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
              {gradientStops(bgStops)}
            </linearGradient>
            <radialGradient
              id={`${uid}-sheen`}
              cx={isTV ? "0.5" : "0.32"}
              cy="0"
              r={isTV ? "0.95" : "0.88"}
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={rimEdge} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
            </linearGradient>
          </>
        )}
        {spec.ambient && (
          <radialGradient id={`${uid}-amb`} cx="0.5" cy="0.65" r="0.55">
            <stop offset="0%" stopColor={spec.ambient} stopOpacity="0.32" />
            <stop offset="100%" stopColor={spec.ambient} stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      {bgStops && (
        <>
          <rect
            x="-6"
            y="-6"
            width={vbW + 12}
            height={vbH + 12}
            fill={`url(#${uid}-bg)`}
          />
          <rect
            x="-6"
            y="-6"
            width={vbW + 12}
            height={vbH + 12}
            fill={`url(#${uid}-sheen)`}
          />
          {!isTV && spec.ambient && (
            <circle cx="50" cy="82" r="42" fill={`url(#${uid}-amb)`} />
          )}
        </>
      )}

      {bodyNodes}

      {bgStops && !isTV && (
        <rect
          x="0.75"
          y="0.75"
          width="98.5"
          height="98.5"
          rx="22"
          fill="none"
          stroke={`url(#${rimEdge})`}
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
});
