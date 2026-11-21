import { memo, useId, type ReactNode } from "react";
import type { EchoGlassIconId } from "./echo-glass-icons";

/**
 * Echo app icons in the macOS 26 (Liquid Glass) idiom, with original artwork.
 *
 * Every icon is a full-bleed background gradient plus a few simple foreground
 * layers. Each layer is rendered with the same glass recipe — soft contact
 * shadow, top-lit body gradient, bright inner rim along the top edge and a
 * faint refracted rim along the bottom — so the whole family shares one
 * material, whatever its colours.
 */

type Stops = readonly [string, string] | readonly [string, string, string];

interface Layer {
  d: string;
  /** glass = white glass; tint = coloured glass; flat = no glass treatment. */
  kind: "glass" | "tint" | "flat";
  colors?: Stops;
  /** Draw the path as a centred stroke of this width instead of a fill. */
  stroke?: number;
  opacity?: number;
  transform?: string;
  glow?: boolean;
  evenodd?: boolean;
}

interface IconDef {
  /** Background gradient (top to bottom); omit for object icons like Trash. */
  bg?: Stops;
  layers: Layer[];
  /** Layers from this index on are wrapped in `<g className={groupClass}>`. */
  group?: { from: number; to: number; className: string };
}

const GLASS: Stops = ["#FFFFFF", "#F4F7FB", "#DCE5F1"];

const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;

function gear(
  cx: number,
  cy: number,
  outer: number,
  root: number,
  teeth: number,
) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step - Math.PI / 2;
    const seq: Array<[number, number]> = [
      [a - step * 0.3, root],
      [a - step * 0.17, outer],
      [a + step * 0.17, outer],
      [a + step * 0.3, root],
    ];
    for (const [ang, r] of seq) {
      pts.push(
        `${(cx + Math.cos(ang) * r).toFixed(2)} ${(cy + Math.sin(ang) * r).toFixed(2)}`,
      );
    }
  }
  return `M${pts.join("L")}Z`;
}

const ticks = (() => {
  const out: string[] = [];
  for (let i = 0; i < 24; i += 1) {
    const a = (i * Math.PI) / 12;
    const r1 = 29.5;
    const r2 = i % 6 === 0 ? 24.5 : 26.5;
    out.push(
      `M${(50 + Math.cos(a) * r1).toFixed(2)} ${(50 + Math.sin(a) * r1).toFixed(2)}L${(50 + Math.cos(a) * r2).toFixed(2)} ${(50 + Math.sin(a) * r2).toFixed(2)}`,
    );
  }
  return out.join("");
})();

const PETALS: Array<Stops> = [
  ["#FFB24D", "#FF8A00"],
  ["#FFE45C", "#FFC300"],
  ["#7BE38A", "#2FBF55"],
  ["#5FE0D2", "#14B8A6"],
  ["#6FC0FF", "#1E7CF2"],
  ["#8F8BFF", "#5A4BF0"],
  ["#D88BFF", "#A845E8"],
  ["#FF7FA0", "#F23D6B"],
];

const GRID_COLORS: Array<Stops> = [
  ["#FF7A7A", "#F03A45"],
  ["#FFBA52", "#FF8A00"],
  ["#FFE15A", "#F7BE00"],
  ["#6FE38C", "#22B455"],
  ["#62D9FF", "#14A8E6"],
  ["#6FA2FF", "#2F66F5"],
  ["#A487FF", "#6D48F5"],
  ["#FF85CC", "#E83C9A"],
  ["#C3C9D2", "#8F98A6"],
];

const ICONS: Record<EchoGlassIconId, IconDef> = {
  "echo-brand": {
    bg: ["#5B7BFF", "#3448F0", "#1E27B8"],
    layers: [
      { d: "M68 29H45.5a21 21 0 0 0 0 42H68", kind: "glass", stroke: 13 },
      {
        d: circle(67, 50, 8.5),
        kind: "tint",
        colors: ["#E6FCFF", "#7EE6FF", "#1FB8F2"],
        glow: true,
      },
    ],
  },
  folder: {
    bg: ["#8AD3FF", "#3A95F5", "#1F6FE0"],
    layers: [
      {
        d: "M18 31a6 6 0 0 1 6-6h16.5a6 6 0 0 1 4.7 2.3l3.3 4.2H76a6 6 0 0 1 6 6V62H18Z",
        kind: "glass",
        opacity: 0.6,
      },
      { d: rr(15, 38, 70, 41, 8.5), kind: "glass" },
      {
        d: rr(39, 55, 22, 4.2, 2.1),
        kind: "flat",
        colors: ["#6FB6FF", "#4A97F2"],
        opacity: 0.75,
      },
    ],
  },
  grid: {
    bg: ["#FFFFFF", "#F2F4F8", "#DFE4EB"],
    layers: GRID_COLORS.map((colors, i) => ({
      d: rr(18 + (i % 3) * 23, 18 + Math.floor(i / 3) * 23, 18, 18, 5.5),
      kind: "tint" as const,
      colors,
    })),
  },
  bag: {
    bg: ["#62C2FF", "#2183F5", "#0B5BD9"],
    layers: [
      { d: "M38.5 39V31a11.5 11.5 0 0 1 23 0v8", kind: "glass", stroke: 6 },
      {
        d: "M27.5 37h45a5 5 0 0 1 5 4.6l2.4 31.4a7 7 0 0 1-7 7.5H27.1a7 7 0 0 1-7-7.5l2.4-31.4a5 5 0 0 1 5-4.6Z",
        kind: "glass",
      },
      {
        d: "M41 53a9 9 0 0 0 18 0",
        kind: "flat",
        colors: ["#2B86F5", "#1666E0"],
        stroke: 4.5,
      },
    ],
  },
  globe: {
    bg: ["#FFFFFF", "#F1F4F8", "#DCE2EA"],
    layers: [
      {
        d: circle(50, 50, 34),
        kind: "tint",
        colors: ["#6FDBFF", "#1C8CFF", "#0A5FE0"],
      },
      {
        d: ticks,
        kind: "flat",
        colors: ["#FFFFFF", "#E6F2FF"],
        stroke: 1.6,
        opacity: 0.85,
      },
      {
        d: "M54.6 54.6L45.4 45.4L71 29Z",
        kind: "tint",
        colors: ["#FF7A6E", "#E8261B"],
      },
      { d: "M45.4 45.4L54.6 54.6L29 71Z", kind: "glass" },
      { d: circle(50, 50, 3.2), kind: "flat", colors: ["#FFFFFF", "#DDE3EA"] },
    ],
  },
  flower: {
    bg: ["#FFFFFF", "#F2F4F8", "#E0E5EC"],
    layers: PETALS.map((colors, i) => ({
      d: rr(42.5, 15, 15, 31, 7.5),
      kind: "tint" as const,
      colors,
      opacity: 0.9,
      transform: `rotate(${i * 45} 50 50)`,
    })),
  },
  phone: {
    bg: ["#8B9AFF", "#5566F5", "#3341D6"],
    layers: [
      { d: rr(27, 14, 34, 72, 9), kind: "glass" },
      {
        d: rr(30.5, 20, 27, 58, 5),
        kind: "flat",
        colors: ["#9DB0FF", "#5A6CF0"],
      },
      { d: "M69 39.5a15 15 0 0 1 0 21", kind: "glass", stroke: 4.5 },
      {
        d: "M76 32a25 25 0 0 1 0 36",
        kind: "glass",
        stroke: 4.5,
        opacity: 0.7,
      },
    ],
  },
  database: {
    bg: ["#FFFFFF", "#F1F4F8", "#DCE2EA"],
    layers: [
      {
        d: rr(21, 62, 58, 16, 8),
        kind: "tint",
        colors: ["#3D8DFF", "#1556DE"],
      },
      {
        d: rr(21, 43, 58, 16, 8),
        kind: "tint",
        colors: ["#5BA9FF", "#2873F0"],
      },
      {
        d: rr(21, 24, 58, 16, 8),
        kind: "tint",
        colors: ["#85C8FF", "#3D8CF7"],
      },
      {
        d: `${circle(31, 32, 2.4)}${circle(31, 51, 2.4)}${circle(31, 70, 2.4)}`,
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
      },
      {
        d: `${rr(39, 30.4, 28, 3.2, 1.6)}${rr(39, 49.4, 28, 3.2, 1.6)}${rr(39, 68.4, 28, 3.2, 1.6)}`,
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
        opacity: 0.8,
      },
    ],
  },
  checklist: {
    bg: ["#FFFFFF", "#F1F4F8", "#DEE3EA"],
    layers: [
      { d: circle(30, 30, 7.5), kind: "tint", colors: ["#5AAEFF", "#0A74F5"] },
      { d: circle(30, 50, 7.5), kind: "tint", colors: ["#FF7A70", "#F2342A"] },
      { d: circle(30, 70, 7.5), kind: "tint", colors: ["#FFBE4F", "#FF9000"] },
      {
        d: "M26.6 30.2l2.4 2.4 4.6-4.9M26.6 50.2l2.4 2.4 4.6-4.9",
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
        stroke: 2.4,
      },
      {
        d: `${rr(44, 27, 36, 6, 3)}${rr(44, 47, 30, 6, 3)}${rr(44, 67, 33, 6, 3)}`,
        kind: "tint",
        colors: ["#D3D8E0", "#B7BEC9"],
      },
    ],
  },
  shield: {
    bg: ["#FFD45A", "#FFA51F", "#FF8000"],
    layers: [
      {
        d: "M50 15.5L77.5 26V47c0 17.5-11.7 30.4-27.5 37.5C34.2 77.4 22.5 64.5 22.5 47V26Z",
        kind: "glass",
      },
      {
        d: "M37 50l9 9 18-18",
        kind: "tint",
        colors: ["#FFB02E", "#F07400"],
        stroke: 7,
      },
    ],
  },
  pulse: {
    bg: ["#363B44", "#1A1D22", "#0B0C0F"],
    layers: [
      {
        d: "M14 30H86M14 50H86M14 70H86M30 14V86M50 14V86M70 14V86",
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
        stroke: 1,
        opacity: 0.09,
      },
      {
        d: "M14 54H31L39.5 29L51 75L60 39L67 54H86",
        kind: "tint",
        colors: ["#9CFFC8", "#2EE08A", "#12B868"],
        stroke: 5.5,
        glow: true,
      },
    ],
  },
  gear: {
    bg: ["#F6F7F9", "#D9DDE3", "#B4BAC4"],
    layers: [
      {
        d: gear(50, 50, 35, 28.5, 12),
        kind: "tint",
        colors: ["#7A818D", "#4A505B", "#2C3038"],
      },
      { d: circle(50, 50, 21), kind: "glass" },
      { d: circle(50, 50, 13), kind: "tint", colors: ["#9AA2AE", "#5C6370"] },
      { d: circle(50, 50, 5.5), kind: "flat", colors: ["#EEF1F5", "#C9CED6"] },
    ],
  },
  downloads: {
    bg: ["#79D0FF", "#2D8CF7", "#0E62DE"],
    layers: [
      {
        d: "M23 58v10a9 9 0 0 0 9 9h36a9 9 0 0 0 9-9V58",
        kind: "glass",
        stroke: 7,
      },
      { d: "M50 21v35M36.5 43.5L50 57l13.5-13.5", kind: "glass", stroke: 8 },
    ],
  },
  trash: {
    layers: [
      {
        d: "M27 30h46l-4.6 52.2a5 5 0 0 1-5 4.6H36.6a5 5 0 0 1-5-4.6Z",
        kind: "tint",
        colors: [
          "rgba(255,255,255,0.92)",
          "rgba(226,234,245,0.82)",
          "rgba(196,208,224,0.86)",
        ],
      },
      {
        d: "M40 38.5l1.4 40M50 38.5v40M60 38.5l-1.4 40",
        kind: "flat",
        colors: ["#9BA8BB", "#8392A8"],
        stroke: 2.4,
        opacity: 0.8,
      },
      { d: rr(23, 22.5, 54, 8, 4), kind: "glass" },
      { d: rr(42, 17, 16, 6, 3), kind: "tint", colors: ["#E6ECF4", "#B8C3D2"] },
    ],
  },
  "trash-full": {
    layers: [
      { d: circle(40, 27, 9), kind: "glass" },
      { d: circle(54.5, 24, 10.5), kind: "glass" },
      { d: circle(63.5, 30, 8), kind: "tint", colors: ["#F4F8FF", "#C9DAF2"] },
      {
        d: "M27 33h46l-4.4 49.2a5 5 0 0 1-5 4.6H36.4a5 5 0 0 1-5-4.6Z",
        kind: "tint",
        colors: [
          "rgba(255,255,255,0.92)",
          "rgba(226,234,245,0.82)",
          "rgba(196,208,224,0.86)",
        ],
      },
      {
        d: "M40 41l1.4 37.5M50 41v37.5M60 41l-1.4 37.5",
        kind: "flat",
        colors: ["#9BA8BB", "#8392A8"],
        stroke: 2.4,
        opacity: 0.8,
      },
      { d: rr(25, 31, 50, 5, 2.5), kind: "glass" },
    ],
    group: { from: 0, to: 3, className: "mac-trash-contents" },
  },
  play: {
    bg: ["#FF6E79", "#F23A50", "#CC1335"],
    layers: [
      {
        d: "M38 27c0-3.5 3.8-5.6 6.8-3.8l28.7 22.4c2.8 1.8 2.8 7 0 8.8L44.8 76.8c-3 1.8-6.8-.3-6.8-3.8Z",
        kind: "glass",
      },
    ],
  },
  book: {
    bg: ["#FFBE57", "#FF9A1F", "#FF7300"],
    layers: [
      {
        d: "M17 28c10.5-2 23-.6 32 5.2V77c-9-5.4-21.5-6.6-32-4.6Z",
        kind: "glass",
        opacity: 0.94,
      },
      {
        d: "M83 28c-10.5-2-23-.6-32 5.2V77c9-5.4 21.5-6.6 32-4.6Z",
        kind: "glass",
      },
    ],
  },
  monitor: {
    bg: ["#F2F4F7", "#D8DDE4", "#BCC3CD"],
    layers: [
      {
        d: rr(13, 19, 74, 49, 7.5),
        kind: "tint",
        colors: ["#353C47", "#161A20"],
      },
      {
        d: rr(17, 23, 66, 41, 4),
        kind: "tint",
        colors: ["#7ADCFF", "#2490FF", "#0B5FDB"],
      },
      {
        d: "M43 68h14l2.5 9h-19Z",
        kind: "tint",
        colors: ["#B6BDC8", "#8D96A3"],
      },
      {
        d: rr(31, 76, 38, 5.5, 2.75),
        kind: "tint",
        colors: ["#C9CFD8", "#9AA2AE"],
      },
    ],
  },
  search: {
    bg: ["#7ACFFF", "#2E8CF7", "#0F62DE"],
    layers: [
      { d: circle(44, 44, 20), kind: "glass", stroke: 8.5 },
      { d: "M59.5 59.5L76 76", kind: "glass", stroke: 10.5 },
    ],
  },
  "play-file": {
    bg: ["#6BC0FF", "#2F80F5", "#1659D9"],
    layers: [
      {
        d: "M33 14h23l18 18v48a6 6 0 0 1-6 6H33a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6Z",
        kind: "glass",
      },
      {
        d: "M56 14v13a5 5 0 0 0 5 5h13Z",
        kind: "tint",
        colors: ["#D8E9FF", "#A6CBFF"],
      },
      {
        d: "M45 48.5l15.5 9.5L45 67.5Z",
        kind: "tint",
        colors: ["#3D95FF", "#1660E6"],
      },
    ],
  },
  picture: {
    bg: ["#FFFFFF", "#F1F4F8", "#DCE2EA"],
    layers: [
      {
        d: rr(15, 19, 70, 62, 9),
        kind: "tint",
        colors: ["#6CCBFF", "#B4E6FF", "#FFD9A6"],
      },
      { d: circle(64, 36, 7), kind: "tint", colors: ["#FFF6C2", "#FFD54A"] },
      {
        d: "M15 69l21-22 16 15 10-9 23 19v0a9 9 0 0 1-9 9H24a9 9 0 0 1-9-9Z",
        kind: "tint",
        colors: ["#4AA6FF", "#1765D8"],
      },
    ],
  },
  speaker: {
    bg: ["#454B57", "#22262D", "#111317"],
    layers: [
      {
        d: "M20 40h12l18-15v50L32 60H20a4 4 0 0 1-4-4V44a4 4 0 0 1 4-4Z",
        kind: "glass",
      },
      {
        d: "M61 38a16 16 0 0 1 0 24",
        kind: "tint",
        colors: ["#8AE6FF", "#2DB8F0"],
        stroke: 5,
      },
      {
        d: "M69 30a27 27 0 0 1 0 40",
        kind: "tint",
        colors: ["#8AE6FF", "#2DB8F0"],
        stroke: 5,
        opacity: 0.65,
      },
    ],
  },
  puzzle: {
    bg: ["#B39BFF", "#7C5CF5", "#5A3AE0"],
    layers: [
      {
        d: "M27 29h15.5c0-5.5 3.3-9.5 7.5-9.5s7.5 4 7.5 9.5H70a5 5 0 0 1 5 5v9c5.5 0 9.5 3.3 9.5 7.5S80.5 58 75 58v12a5 5 0 0 1-5 5H57.5c0-5.5-3.3-9.5-7.5-9.5s-7.5 4-7.5 9.5H27a5 5 0 0 1-5-5V58c5.5 0 9.5-3.3 9.5-7.5S27.5 43 22 43v-9a5 5 0 0 1 5-5Z",
        kind: "glass",
      },
    ],
  },
  chat: {
    bg: ["#8E86FF", "#5F57F5", "#3B34D6"],
    layers: [
      {
        d: "M34 19h32a12 12 0 0 1 12 12v23a12 12 0 0 1-12 12H45L31 77V66h3a12 12 0 0 1-12-12V31a12 12 0 0 1 12-12Z",
        kind: "glass",
      },
      {
        d: `${circle(38, 42.5, 4.2)}${circle(50, 42.5, 4.2)}${circle(62, 42.5, 4.2)}`,
        kind: "tint",
        colors: ["#8F86FF", "#5149EE"],
      },
    ],
  },
  drive: {
    bg: ["#7AD6FF", "#2B8DF5", "#1366DE"],
    layers: [
      { d: rr(22, 18, 56, 64, 11), kind: "glass" },
      { d: circle(50, 45, 16), kind: "tint", colors: ["#E2EEFA", "#B3C9E2"] },
      { d: circle(50, 45, 4.5), kind: "tint", colors: ["#8597AE", "#55697F"] },
      {
        d: rr(30, 68.5, 26, 4.2, 2.1),
        kind: "tint",
        colors: ["#C7D3E2", "#A3B3C7"],
      },
      {
        d: circle(67, 70.6, 2.6),
        kind: "flat",
        colors: ["#5CF29A", "#22C76A"],
        glow: true,
      },
    ],
  },
  link: {
    bg: ["#62E8D3", "#1DB9AE", "#0A8F8C"],
    layers: [
      { d: rr(15, 25, 50, 34, 5), kind: "glass" },
      {
        d: rr(18.5, 28.5, 43, 27, 2.5),
        kind: "flat",
        colors: ["#5FDCCB", "#119A95"],
      },
      { d: "M9 61h62l-3 5H12Z", kind: "glass" },
      { d: rr(63, 35, 23, 42, 5.5), kind: "glass" },
      {
        d: rr(66.2, 40, 16.6, 31, 2.5),
        kind: "flat",
        colors: ["#5FDCCB", "#119A95"],
      },
    ],
  },
  terminal: {
    bg: ["#46474B", "#1E1F22", "#0D0D0F"],
    layers: [
      { d: "M28 39.5l11.5 10.5L28 60.5", kind: "glass", stroke: 5.5 },
      { d: "M46 61h17", kind: "glass", stroke: 5.5 },
    ],
  },
  kanban: {
    bg: ["#FFFFFF", "#F1F4F8", "#DCE2EA"],
    layers: [
      {
        d: rr(19, 21, 18, 56, 6),
        kind: "tint",
        colors: ["#5EA8FF", "#1E6EF2"],
      },
      {
        d: rr(41, 21, 18, 38, 6),
        kind: "tint",
        colors: ["#FFBF55", "#FF8F00"],
      },
      {
        d: rr(63, 21, 18, 47, 6),
        kind: "tint",
        colors: ["#6FE08E", "#21B456"],
      },
    ],
  },
  chart: {
    bg: ["#163450", "#0C2033", "#06111C"],
    layers: [
      {
        d: "M16 74L34 57l14 6 18-23 18-11v53H16Z",
        kind: "flat",
        colors: ["rgba(64,230,150,0.45)", "rgba(64,230,150,0)"],
      },
      {
        d: "M16 74L34 57l14 6 18-23 18-11",
        kind: "tint",
        colors: ["#A4FFCF", "#36E08F"],
        stroke: 5,
        glow: true,
      },
    ],
  },
  pen: {
    bg: ["#FF84AE", "#FF4D79", "#E8204F"],
    layers: [
      { d: "M50 15l22 35-12 24H40L28 50Z", kind: "glass" },
      {
        d: "M50 16v32",
        kind: "flat",
        colors: ["#FF5A80", "#F0365F"],
        stroke: 3,
      },
      { d: circle(50, 52, 4.5), kind: "flat", colors: ["#FF5A80", "#F0365F"] },
      { d: rr(37, 77, 26, 8, 3), kind: "glass" },
    ],
  },
  quill: {
    bg: ["#FFD06A", "#FFAA2E", "#FF8A00"],
    layers: [
      {
        d: "M78 18C54 20 32 38 24 66l-4 16 14-6c26-8 43-30 44-58Z",
        kind: "glass",
      },
      {
        d: "M31 71L63 36",
        kind: "flat",
        colors: ["#F59A1D", "#E07A00"],
        stroke: 3,
      },
    ],
  },
  helix: {
    bg: ["#BE98FF", "#8A5CF5", "#6337E0"],
    layers: [
      {
        d: "M39 30h22M36 50h28M39 70h22",
        kind: "flat",
        colors: ["#FFFFFF", "#FFFFFF"],
        stroke: 3.4,
        opacity: 0.6,
      },
      { d: "M33 20c0 17 34 17 34 30s-34 13-34 30", kind: "glass", stroke: 6.5 },
      {
        d: "M67 20c0 17-34 17-34 30s34 13 34 30",
        kind: "tint",
        colors: ["#B4F1FF", "#5CD2F5"],
        stroke: 6.5,
      },
    ],
  },
  bolt: {
    bg: ["#FFE45C", "#FFC21A", "#FF9A00"],
    layers: [{ d: "M56 13L25 55h22l-5 32 33-42H53Z", kind: "glass" }],
  },
  people: {
    bg: ["#6AC2FF", "#2D84F5", "#1460DC"],
    layers: [
      { d: circle(63, 36, 10), kind: "glass", opacity: 0.72 },
      { d: "M48 74c0-12 7-18 16-18s16 6 16 18Z", kind: "glass", opacity: 0.72 },
      { d: circle(40, 38, 12.5), kind: "glass" },
      { d: "M19 78c0-14 9-21 21-21s21 7 21 21Z", kind: "glass" },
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
  className?: string;
}

export const EchoAppIcon = memo(function EchoAppIcon({
  icon,
  className,
}: EchoAppIconProps) {
  const uid = useId().replace(/:/g, "");
  const def = ICONS[icon];
  const blur = `${uid}-blur`;
  const glow = `${uid}-glow`;
  const rimLight = `${uid}-rim`;
  const rimEdge = `${uid}-edge`;

  const parts: ReactNode[] = def.layers.map((layer, i) => {
    const id = `${uid}-l${i}`;
    const body = `${id}-g`;
    const clip = `${id}-c`;
    const stops = layer.colors ?? GLASS;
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
            y1="12"
            x2="0"
            y2="88"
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
          <use
            href={`#${id}`}
            {...paint("#071a36")}
            opacity={0.26}
            filter={`url(#${blur})`}
            transform="translate(0 1.8)"
          />
        )}
        {layer.glow && (
          <use
            href={`#${id}`}
            {...paint(`url(#${body})`)}
            opacity={0.75}
            filter={`url(#${glow})`}
          />
        )}
        <use href={`#${id}`} {...paint(`url(#${body})`)} />
        {glassy &&
          (isStroke ? (
            <use
              href={`#${id}`}
              fill="none"
              stroke={`url(#${rimLight})`}
              strokeWidth={Math.max(1, (layer.stroke ?? 4) * 0.28)}
              strokeLinecap="round"
              strokeLinejoin="round"
              transform="translate(0 -0.6)"
              opacity={0.85}
            />
          ) : (
            <g clipPath={`url(#${clip})`}>
              <use
                href={`#${id}`}
                fill="none"
                stroke={`url(#${rimLight})`}
                strokeWidth={2.6}
              />
            </g>
          ))}
      </g>
    );
  });

  const content = def.group
    ? [
        ...parts.slice(0, def.group.from),
        <g key="group" className={def.group.className}>
          {parts.slice(def.group.from, def.group.to)}
        </g>,
        ...parts.slice(def.group.to),
      ]
    : parts;

  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      data-plate={def.bg ? "squircle" : "object"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={blur} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.7" />
        </filter>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <linearGradient
          id={rimLight}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="12"
          x2="0"
          y2="88"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
        </linearGradient>
        {def.bg && (
          <>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
              {gradientStops(def.bg)}
            </linearGradient>
            <radialGradient id={`${uid}-sheen`} cx="0.3" cy="0" r="0.9">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={rimEdge} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.5" />
            </linearGradient>
          </>
        )}
      </defs>
      {def.bg && (
        <>
          <rect width="100" height="100" fill={`url(#${uid}-bg)`} />
          <rect width="100" height="100" fill={`url(#${uid}-sheen)`} />
        </>
      )}
      {def.bg ? (
        content
      ) : (
        <g transform="translate(50 54) scale(1.16) translate(-50 -54)">
          {content}
        </g>
      )}
      {def.bg && (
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
