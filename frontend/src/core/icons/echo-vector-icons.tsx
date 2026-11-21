import { memo, useId } from "react";
import type { EchoGlassIconId } from "./echo-glass-icons";

export interface EchoVectorIconProps {
  icon: EchoGlassIconId;
  /** Square (1:1) for Dock/Launchpad/Shortcuts/Chips; wide (5:3) for TV tiles. */
  variant?: "square" | "wide";
  className?: string;
}

type SurfaceKind =
  | "porcelain"
  | "sapphire"
  | "cobalt"
  | "teal"
  | "crimson"
  | "amber"
  | "iris"
  | "silver"
  | "instrument"
  | "sky";

/**
 * Curated macOS Sequoia / tvOS material palette:
 * luminous porcelain ceramics, crisp sapphire/cobalt blues, anodized aluminum,
 * and deep dark-titanium instrument plates.
 */
const SURFACES: Record<
  SurfaceKind,
  {
    top: string;
    mid: string;
    base: string;
    bloom: string;
    bloomOpacity: number;
  }
> = {
  porcelain: {
    top: "#FFFFFF",
    mid: "#F7F9FD",
    base: "#E5ECF6",
    bloom: "#FFFFFF",
    bloomOpacity: 0.9,
  },
  sapphire: {
    top: "#62C8FF",
    mid: "#2B93FA",
    base: "#126AE5",
    bloom: "#B8EBFF",
    bloomOpacity: 0.42,
  },
  cobalt: {
    top: "#5F78FF",
    mid: "#3C51EC",
    base: "#202DC0",
    bloom: "#A8BDFF",
    bloomOpacity: 0.36,
  },
  teal: {
    top: "#3ADBC9",
    mid: "#17B3AA",
    base: "#0B8388",
    bloom: "#B3FFF4",
    bloomOpacity: 0.35,
  },
  crimson: {
    top: "#FF6B77",
    mid: "#F03F58",
    base: "#CE1E3F",
    bloom: "#FFB5BE",
    bloomOpacity: 0.34,
  },
  amber: {
    top: "#FFC652",
    mid: "#F79B26",
    base: "#E57116",
    bloom: "#FFF0B3",
    bloomOpacity: 0.4,
  },
  iris: {
    top: "#977FFF",
    mid: "#755AF2",
    base: "#543BD9",
    bloom: "#D8CBFF",
    bloomOpacity: 0.36,
  },
  silver: {
    top: "#F2F5FA",
    mid: "#D1D8E3",
    base: "#A5B0C2",
    bloom: "#FFFFFF",
    bloomOpacity: 0.6,
  },
  instrument: {
    top: "#3A4252",
    mid: "#252B37",
    base: "#141820",
    bloom: "#788CA8",
    bloomOpacity: 0.28,
  },
  sky: {
    top: "#4BC5FF",
    mid: "#2695F5",
    base: "#1468DC",
    bloom: "#BAE9FF",
    bloomOpacity: 0.4,
  },
};

const ICON_SURFACE: Record<EchoGlassIconId, SurfaceKind> = {
  "echo-brand": "cobalt",
  play: "crimson",
  book: "teal",
  grid: "porcelain",
  monitor: "porcelain",
  gear: "silver",
  search: "porcelain",
  "play-file": "sapphire",
  picture: "porcelain",
  speaker: "instrument",
  folder: "sapphire",
  puzzle: "iris",
  bag: "sapphire",
  globe: "porcelain",
  flower: "porcelain",
  phone: "sky",
  database: "porcelain",
  checklist: "iris",
  shield: "amber",
  pulse: "instrument",
  chat: "cobalt",
  drive: "sapphire",
  link: "teal",
  terminal: "instrument",
  kanban: "iris",
  chart: "teal",
  pen: "crimson",
  quill: "amber",
  helix: "cobalt",
  bolt: "amber",
  people: "sapphire",
  downloads: "porcelain",
  trash: "porcelain",
  "trash-full": "porcelain",
};

/**
 * Hand-crafted macOS-inspired precision vector icon suite.
 * Uses unique per-instance gradient/filter IDs via useId() so multiple copies
 * across Desktop, Dock, Launchpad, Intent Chips, and TV never collide.
 */
export const EchoVectorIcon = memo(function EchoVectorIcon({
  icon,
  variant = "square",
  className,
}: EchoVectorIconProps) {
  const uid = useId().replace(/:/g, "");
  const gBg = `${uid}-bg`;
  const gBloom = `${uid}-bl`;
  const gGloss = `${uid}-gl`;
  const gAccent = `${uid}-ac`;
  const gAccent2 = `${uid}-ac2`;
  const gMetal = `${uid}-mt`;
  const fDrop = `${uid}-sh`;

  const surfaceKind = ICON_SURFACE[icon];
  const surface = SURFACES[surfaceKind];
  const wide = variant === "wide";
  const vbW = wide ? 160 : 100;
  const vbH = wide ? 96 : 100;
  // Center the 100x100 artwork coordinate space cleanly inside the 160x96 (5:3) TV card.
  const artTransform = wide ? "translate(32 0) scale(0.96)" : undefined;
  const isLightPlate = surfaceKind === "porcelain" || surfaceKind === "silver";

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={gBg} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor={surface.top} />
          <stop offset="52%" stopColor={surface.mid} />
          <stop offset="100%" stopColor={surface.base} />
        </linearGradient>
        <radialGradient
          id={gBloom}
          cx={wide ? "0.5" : "0.28"}
          cy={wide ? "0.18" : "0.14"}
          r={wide ? "0.78" : "0.85"}
        >
          <stop
            offset="0%"
            stopColor={surface.bloom}
            stopOpacity={surface.bloomOpacity}
          />
          <stop offset="100%" stopColor={surface.bloom} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={gGloss} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0%"
            stopColor="#FFFFFF"
            stopOpacity={isLightPlate ? "0.55" : "0.24"}
          />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={gAccent} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DFE8F7" />
        </linearGradient>
        <linearGradient id={gAccent2} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor="#5CC6FF" />
          <stop offset="55%" stopColor="#268BF7" />
          <stop offset="100%" stopColor="#1263DE" />
        </linearGradient>
        <linearGradient id={gMetal} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#6C778A" />
          <stop offset="50%" stopColor="#525C6E" />
          <stop offset="100%" stopColor="#3B4352" />
        </linearGradient>
        <filter id={fDrop} x="-20%" y="-20%" width="140%" height="145%">
          <feDropShadow
            dx="0"
            dy="2.4"
            stdDeviation="2.5"
            floodColor="#09152B"
            floodOpacity={isLightPlate ? "0.15" : "0.26"}
          />
        </filter>
      </defs>

      {/* Base macOS material plate */}
      <rect width={vbW} height={vbH} fill={`url(#${gBg})`} />
      <rect width={vbW} height={vbH} fill={`url(#${gBloom})`} />
      <rect width={vbW} height={vbH * 0.48} fill={`url(#${gGloss})`} />

      <g transform={artTransform} filter={`url(#${fDrop})`}>
        {renderGlyph(icon, { uid, gAccent, gAccent2, gMetal })}
      </g>
    </svg>
  );
});

function renderGlyph(
  icon: EchoGlassIconId,
  ids: { uid: string; gAccent: string; gAccent2: string; gMetal: string },
) {
  const { uid, gAccent, gAccent2, gMetal } = ids;

  switch (icon) {
    case "echo-brand":
      return (
        <>
          <defs>
            <radialGradient id={`${uid}-orb`} cx="0.35" cy="0.3" r="0.7">
              <stop offset="0%" stopColor="#D8FCFF" />
              <stop offset="45%" stopColor="#6CE6FF" />
              <stop offset="100%" stopColor="#1BB9F5" />
            </radialGradient>
            <radialGradient id={`${uid}-halo`} cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#6CE6FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6CE6FF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="67" cy="50" r="22" fill={`url(#${uid}-halo)`} />
          <path
            d="M68 28.5H44.5C32.6 28.5 23 38.1 23 50C23 61.9 32.6 71.5 44.5 71.5H68"
            stroke={`url(#${gAccent})`}
            strokeWidth="13.2"
            strokeLinecap="round"
          />
          <path
            d="M65 25.2H44.5C35.2 25.2 27.6 31.1 24.8 39.4"
            stroke="#FFFFFF"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="67" cy="50" r="9" fill={`url(#${uid}-orb)`} />
          <circle cx="64.5" cy="47.2" r="2.6" fill="#FFFFFF" opacity="0.92" />
        </>
      );

    case "folder":
      return (
        <>
          <path
            d="M16 32C16 27.3 19.8 23.5 24.5 23.5H40.2C43 23.5 45.6 24.9 47.1 27.3L50 32H75.5C80.2 32 84 35.8 84 40.5V70.5C84 75.2 80.2 79 75.5 79H24.5C19.8 79 16 75.2 16 70.5V32Z"
            fill="#0F54BA"
            opacity="0.38"
          />
          <path
            d="M16 30.5C16 26.1 19.6 22.5 24 22.5H39.8C42.6 22.5 45.2 24 46.6 26.4L49.4 31H76C80.4 31 84 34.6 84 39V44H16V30.5Z"
            fill="#C7E9FF"
          />
          <rect
            x="22"
            y="32.5"
            width="56"
            height="10"
            rx="4"
            fill="#FFFFFF"
            opacity="0.82"
          />
          <rect
            x="16"
            y="36.5"
            width="68"
            height="41.5"
            rx="9.5"
            fill={`url(#${gAccent})`}
          />
          <rect
            x="16"
            y="36.5"
            width="68"
            height="5.5"
            rx="2.75"
            fill="#FFFFFF"
            opacity="0.82"
          />
          <rect
            x="35"
            y="54"
            width="30"
            height="4"
            rx="2"
            fill="#56B1FF"
            opacity="0.58"
          />
        </>
      );

    case "grid":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-g1`} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#58BFFF" />
              <stop offset="100%" stopColor="#1B78F0" />
            </linearGradient>
            <linearGradient id={`${uid}-g2`} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#FF7A84" />
              <stop offset="100%" stopColor="#E6364D" />
            </linearGradient>
            <linearGradient id={`${uid}-g3`} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#46E0CE" />
              <stop offset="100%" stopColor="#129E96" />
            </linearGradient>
            <linearGradient id={`${uid}-g4`} x1="0" y1="0" x2="0.2" y2="1">
              <stop offset="0%" stopColor="#9D85FF" />
              <stop offset="100%" stopColor="#5E42E0" />
            </linearGradient>
          </defs>
          <rect
            x="19"
            y="19"
            width="27"
            height="27"
            rx="8"
            fill={`url(#${uid}-g1)`}
          />
          <rect
            x="54"
            y="19"
            width="27"
            height="27"
            rx="8"
            fill={`url(#${uid}-g2)`}
          />
          <rect
            x="19"
            y="54"
            width="27"
            height="27"
            rx="8"
            fill={`url(#${uid}-g3)`}
          />
          <rect
            x="54"
            y="54"
            width="27"
            height="27"
            rx="8"
            fill={`url(#${uid}-g4)`}
          />
          {[
            [22.5, 22],
            [57.5, 22],
            [22.5, 57],
            [57.5, 57],
          ].map(([x, y]) => (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="20"
              height="6.5"
              rx="3.25"
              fill="#FFFFFF"
              opacity="0.34"
            />
          ))}
        </>
      );

    case "bag":
      return (
        <>
          <path
            d="M36 37V29.5C36 21.8 42.3 15.5 50 15.5C57.7 15.5 64 21.8 64 29.5V37"
            stroke="#FFFFFF"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <rect
            x="21"
            y="34"
            width="58"
            height="47"
            rx="11.5"
            fill={`url(#${gAccent})`}
          />
          <path
            d="M41.5 52.5C41.5 57.2 45.3 61 50 61C54.7 61 58.5 57.2 58.5 52.5"
            stroke="#1B72EB"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <circle cx="38" cy="43.5" r="2.8" fill="#1B72EB" opacity="0.52" />
          <circle cx="62" cy="43.5" r="2.8" fill="#1B72EB" opacity="0.52" />
        </>
      );

    case "globe":
      return (
        <>
          <circle cx="50" cy="50" r="35" fill={`url(#${gAccent2})`} />
          <circle
            cx="50"
            cy="50"
            r="31.5"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
            (deg) => (
              <line
                key={deg}
                x1="50"
                y1="19.5"
                x2="50"
                y2={deg % 90 === 0 ? "25.5" : "23.2"}
                stroke="#FFFFFF"
                strokeOpacity={deg % 90 === 0 ? "0.92" : "0.58"}
                strokeWidth={deg % 90 === 0 ? "2.1" : "1.3"}
                strokeLinecap="round"
                transform={`rotate(${deg} 50 50)`}
              />
            ),
          )}
          <polygon points="50,50 43.8,43.8 71,29 56.2,56.2" fill="#FF4B55" />
          <polygon points="50,50 56.2,56.2 29,71 43.8,43.8" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="3.6" fill="#E8EEF6" />
        </>
      );

    case "flower":
      return (
        <>
          {[
            { deg: 0, color: "#FF9F1C" },
            { deg: 45, color: "#FFD12A" },
            { deg: 90, color: "#5AD65A" },
            { deg: 135, color: "#28CBB8" },
            { deg: 180, color: "#3498FF" },
            { deg: 225, color: "#7B66FF" },
            { deg: 270, color: "#D95CE6" },
            { deg: 315, color: "#FF5C6C" },
          ].map(({ deg, color }) => (
            <rect
              key={deg}
              x="42.2"
              y="15.5"
              width="15.6"
              height="30"
              rx="7.8"
              fill={color}
              fillOpacity="0.88"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="6.2" fill="#FFFFFF" opacity="0.94" />
        </>
      );

    case "phone":
      return (
        <>
          <rect
            x="23"
            y="17"
            width="37"
            height="66"
            rx="9"
            fill={`url(#${gAccent})`}
          />
          <rect x="27" y="23" width="29" height="52" rx="4.5" fill="#154AC0" />
          <rect
            x="27"
            y="23"
            width="29"
            height="25"
            rx="4.5"
            fill="#5CC8FF"
            opacity="0.48"
          />
          <rect
            x="36.5"
            y="19.8"
            width="10"
            height="2.2"
            rx="1.1"
            fill="#88A6D6"
          />
          <path
            d="M67 39C72.5 43.8 72.5 56.2 67 61"
            stroke="#FFFFFF"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <path
            d="M75.5 30.5C84 39.2 84 60.8 75.5 69.5"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
        </>
      );

    case "database":
      return (
        <>
          <rect x="21" y="59" width="58" height="17.5" rx="6" fill="#1473E2" />
          <rect
            x="21"
            y="40.5"
            width="58"
            height="17.5"
            rx="6"
            fill="#2A9FF6"
          />
          <rect x="21" y="22" width="58" height="17.5" rx="6" fill="#5CC8FF" />
          {[30.75, 49.25, 67.75].map((cy, idx) => (
            <g key={cy}>
              <circle
                cx="31.5"
                cy={cy}
                r="2.9"
                fill={idx === 0 ? "#FFFFFF" : "#BAF8EC"}
              />
              <rect
                x="41"
                y={cy - 1.8}
                width="27"
                height="3.6"
                rx="1.8"
                fill="#FFFFFF"
                opacity="0.78"
              />
            </g>
          ))}
        </>
      );

    case "checklist":
      return (
        <>
          <rect
            x="22"
            y="20"
            width="56"
            height="63"
            rx="10.5"
            fill={`url(#${gAccent})`}
          />
          <rect x="36.5" y="14" width="27" height="10" rx="5" fill="#CFC6FF" />
          <path
            d="M32 42L36.5 46.5L44.8 37.5"
            stroke="#593FE0"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="50"
            y="39.8"
            width="18.5"
            height="4.5"
            rx="2.25"
            fill="#7D6BF2"
          />
          <path
            d="M32 59.5L36.5 64L44.8 55"
            stroke="#593FE0"
            strokeWidth="4.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="50"
            y="57.2"
            width="14.5"
            height="4.5"
            rx="2.25"
            fill="#A699FA"
          />
        </>
      );

    case "shield":
      return (
        <>
          <path
            d="M50 15.5L78.5 26.8V48.5C78.5 65.8 66.2 79 50 84.5C33.8 79 21.5 65.8 21.5 48.5V26.8L50 15.5Z"
            fill={`url(#${gAccent})`}
          />
          <path
            d="M50 19.5L74.5 29.2V48.2C74.5 63.2 63.8 74.6 50 79.6V19.5Z"
            fill="#FFFFFF"
            opacity="0.38"
          />
          <path
            d="M36.5 49.5L45.8 58.8L64.5 40.2"
            stroke="#E27016"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    case "pulse":
      return (
        <>
          {[28, 42, 56, 70].map((y) => (
            <line
              key={y}
              x1="14"
              y1={y}
              x2="86"
              y2={y}
              stroke="#FFFFFF"
              strokeOpacity="0.1"
              strokeWidth="1.2"
            />
          ))}
          {[28, 50, 72].map((x) => (
            <line
              key={x}
              x1={x}
              y1="16"
              x2={x}
              y2="84"
              stroke="#FFFFFF"
              strokeOpacity="0.1"
              strokeWidth="1.2"
            />
          ))}
          <path
            d="M14 54H31L39 29L50 73L60 39L67 54H86"
            stroke="#34E3A2"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="84" cy="54" r="4.2" fill="#B2FDE3" />
        </>
      );

    case "gear":
      return (
        <>
          <g fill={`url(#${gMetal})`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="43.5"
                y="13.5"
                width="13"
                height="16.5"
                rx="4.2"
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
          </g>
          <circle cx="50" cy="50" r="28.5" fill={`url(#${gMetal})`} />
          <circle
            cx="50"
            cy="50"
            r="22.5"
            fill={`url(#${gAccent})`}
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <circle cx="50" cy="50" r="11.5" fill={`url(#${gMetal})`} />
          <circle cx="50" cy="50" r="5.5" fill="#E6ECF5" />
        </>
      );

    case "downloads":
      return (
        <>
          <circle cx="50" cy="50" r="34" fill={`url(#${gAccent2})`} />
          <path
            d="M50 30.5V62M36 49.5L50 63.5L64 49.5"
            stroke="#FFFFFF"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="33"
            y="69"
            width="34"
            height="4.6"
            rx="2.3"
            fill="#FFFFFF"
            opacity="0.88"
          />
        </>
      );

    case "trash":
    case "trash-full": {
      const full = icon === "trash-full";
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-bin`} x1="0" y1="0" x2="1" y2="0.2">
              <stop offset="0%" stopColor="#DCE3EE" />
              <stop offset="48%" stopColor="#BFC9D9" />
              <stop offset="100%" stopColor="#9DA8BC" />
            </linearGradient>
          </defs>
          {full && (
            <g className="mac-trash-contents">
              <circle cx="39" cy="28" r="9" fill="#DCE9FA" />
              <circle cx="52" cy="25" r="10.5" fill="#FFFFFF" />
              <circle cx="63" cy="29.5" r="8" fill="#B8D5F7" />
            </g>
          )}
          <path
            d="M26.5 31H73.5L68.2 78.2C67.7 81.8 64.7 84.5 61 84.5H39C35.3 84.5 32.3 81.8 31.8 78.2L26.5 31Z"
            fill={`url(#${uid}-bin)`}
            stroke="#8793A8"
            strokeWidth="2.2"
          />
          <rect x="22.5" y="25" width="55" height="7" rx="3.5" fill="#95A1B6" />
          <rect
            x="24.5"
            y="26.2"
            width="51"
            height="2.2"
            rx="1.1"
            fill="#FFFFFF"
            opacity="0.55"
          />
          {!full && (
            <rect x="41" y="18" width="18" height="6" rx="3" fill="#8793A8" />
          )}
          {[39, 50, 61].map((x) => (
            <line
              key={x}
              x1={x}
              y1="40"
              x2={x + (x === 50 ? 0 : x < 50 ? 1.6 : -1.6)}
              y2="74.5"
              stroke="#748096"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ))}
        </>
      );
    }

    case "play":
      return (
        <>
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="#FFFFFF"
            fillOpacity="0.16"
            stroke="#FFFFFF"
            strokeOpacity="0.34"
            strokeWidth="2"
          />
          <path
            d="M40.5 33.5C40.5 30.3 44 28.3 46.8 29.9L68.8 46.4C71.3 48 71.3 52 68.8 53.6L46.8 70.1C44 71.7 40.5 69.7 40.5 66.5V33.5Z"
            fill={`url(#${gAccent})`}
          />
        </>
      );

    case "book":
      return (
        <>
          <path
            d="M19 32.5C19 29 22 26.5 25.5 26.9C34 27.8 42.5 30.2 48 34V76.5C42.5 73 34 71 24.8 70.5C21.6 70.3 19 67.8 19 64.6V32.5Z"
            fill="#C9F5EF"
            opacity="0.5"
          />
          <path
            d="M81 32.5C81 29 78 26.5 74.5 26.9C66 27.8 57.5 30.2 52 34V76.5C57.5 73 66 71 75.2 70.5C78.4 70.3 81 67.8 81 64.6V32.5Z"
            fill="#C9F5EF"
            opacity="0.5"
          />
          <path
            d="M20 29.5C20 26 23 23.5 26.5 23.9C35 24.8 43 27.3 48.2 31V73.5C42.5 70 34.5 68 25.5 67.5C22.4 67.3 20 64.9 20 61.8V29.5Z"
            fill={`url(#${gAccent})`}
          />
          <path
            d="M80 29.5C80 26 77 23.5 73.5 23.9C65 24.8 57 27.3 51.8 31V73.5C57.5 70 65.5 68 74.5 67.5C77.6 67.3 80 64.9 80 61.8V29.5Z"
            fill="#FFFFFF"
          />
          <rect
            x="48.5"
            y="29.5"
            width="3"
            height="45"
            rx="1.5"
            fill="#0F8986"
            opacity="0.32"
          />
          {[38, 47, 56].map((y) => (
            <g key={y} opacity="0.45">
              <line
                x1="27"
                y1={y}
                x2="42"
                y2={y + 1.5}
                stroke="#118E8A"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <line
                x1="58"
                y1={y + 1.5}
                x2="73"
                y2={y}
                stroke="#118E8A"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
          ))}
        </>
      );

    case "monitor":
      return (
        <>
          <rect
            x="15"
            y="19"
            width="70"
            height="49"
            rx="8.5"
            fill="#232B38"
            stroke="#C9D3E3"
            strokeWidth="2"
          />
          <rect
            x="19.5"
            y="23.5"
            width="61"
            height="40"
            rx="4.5"
            fill={`url(#${gAccent2})`}
          />
          <path
            d="M19.5 51.5C32 42 46 57.5 62 46C70 40.5 76 42 80.5 44.5V63.5H19.5V51.5Z"
            fill="#83EAFF"
            opacity="0.58"
          />
          <path
            d="M19.5 23.5H54L36 63.5H19.5V23.5Z"
            fill="#FFFFFF"
            opacity="0.14"
          />
          <path d="M43 68H57L59 77H41L43 68Z" fill="#9AA6BA" />
          <rect x="32" y="75.5" width="36" height="5" rx="2.5" fill="#7D899E" />
        </>
      );

    case "search":
      return (
        <>
          <circle
            cx="44.5"
            cy="44.5"
            r="22.5"
            fill="#E8F5FF"
            stroke={`url(#${gAccent2})`}
            strokeWidth="7.5"
          />
          <path
            d="M34.5 36.5C37.5 32.5 42.5 30.5 47.5 31"
            stroke="#FFFFFF"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <line
            x1="61.5"
            y1="61.5"
            x2="77.5"
            y2="77.5"
            stroke="#1570E8"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
        </>
      );

    case "play-file":
      return (
        <>
          <path
            d="M24 21.5C24 18.2 26.7 15.5 30 15.5H57L76 34.5V78.5C76 81.8 73.3 84.5 70 84.5H30C26.7 84.5 24 81.8 24 78.5V21.5Z"
            fill={`url(#${gAccent})`}
          />
          <path
            d="M57 15.5V29.5C57 32.3 59.2 34.5 62 34.5H76L57 15.5Z"
            fill="#9FD4FF"
          />
          <circle cx="50" cy="54.5" r="14.5" fill="#1773EB" opacity="0.12" />
          <path
            d="M44.5 46.8C44.5 44.7 46.8 43.4 48.6 44.5L60.8 52C62.5 53.1 62.5 55.5 60.8 56.6L48.6 64.1C46.8 65.2 44.5 63.9 44.5 61.8V46.8Z"
            fill="#1570E8"
          />
        </>
      );

    case "picture":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4EC0FF" />
              <stop offset="58%" stopColor="#A6E4FF" />
              <stop offset="100%" stopColor="#FFE0A3" />
            </linearGradient>
          </defs>
          <rect x="15" y="17" width="70" height="66" rx="11" fill="#FFFFFF" />
          <rect
            x="18.5"
            y="20.5"
            width="63"
            height="59"
            rx="8"
            fill={`url(#${uid}-sky)`}
          />
          <circle cx="64.5" cy="34.5" r="7" fill="#FFF6BF" />
          <path
            d="M18.5 64L39 44.5L56 61L66 51.5L81.5 66V71.5C81.5 75.9 77.9 79.5 73.5 79.5H26.5C22.1 79.5 18.5 75.9 18.5 71.5V64Z"
            fill="#2779E0"
          />
          <path
            d="M18.5 68L36.5 52L57.5 70.5L81.5 61V71.5C81.5 75.9 77.9 79.5 73.5 79.5H26.5C22.1 79.5 18.5 75.9 18.5 71.5V68Z"
            fill="#179E9A"
            opacity="0.9"
          />
        </>
      );

    case "speaker":
      return (
        <>
          <path
            d="M19.5 40H33L51.5 23.5V76.5L33 60H19.5C17.3 60 15.5 58.2 15.5 56V44C15.5 41.8 17.3 40 19.5 40Z"
            fill={`url(#${gAccent})`}
          />
          <path
            d="M62 37.5C67.8 43 67.8 57 62 62.5"
            stroke="#59D4FF"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          <path
            d="M71.5 28.5C81 38.2 81 61.8 71.5 71.5"
            stroke="#59D4FF"
            strokeOpacity="0.65"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
        </>
      );

    case "puzzle":
      return (
        <>
          <path
            d="M27 29H42.5C42.5 23.5 45.8 19.5 50 19.5C54.2 19.5 57.5 23.5 57.5 29H70C72.8 29 75 31.2 75 34V43C80.5 43 84.5 46.3 84.5 50.5C84.5 54.7 80.5 58 75 58V70C75 72.8 72.8 75 70 75H57.5C57.5 69.5 54.2 65.5 50 65.5C45.8 65.5 42.5 69.5 42.5 75H27C24.2 75 22 72.8 22 70V58C27.5 58 31.5 54.7 31.5 50.5C31.5 46.3 27.5 43 22 43V34C22 31.2 24.2 29 27 29Z"
            fill={`url(#${gAccent})`}
          />
          <circle cx="50" cy="48" r="6.5" fill="#755AF2" opacity="0.24" />
        </>
      );

    case "chat":
      return (
        <>
          <path
            d="M20 30C20 23.4 25.4 18 32 18H68C74.6 18 80 23.4 80 30V58C80 64.6 74.6 70 68 70H42L25 81.5V70H32C25.4 70 20 64.6 20 58V30Z"
            fill={`url(#${gAccent})`}
          />
          <circle cx="37" cy="44" r="4.6" fill="#3548DF" />
          <circle cx="50" cy="44" r="4.6" fill="#2388F5" />
          <circle cx="63" cy="44" r="4.6" fill="#21BFD8" />
        </>
      );

    case "drive":
      return (
        <>
          <rect
            x="22"
            y="17.5"
            width="56"
            height="65"
            rx="10.5"
            fill={`url(#${gAccent})`}
          />
          <circle
            cx="50"
            cy="43.5"
            r="15.5"
            stroke="#227EED"
            strokeWidth="4.2"
            fill="#E3F2FF"
          />
          <circle cx="50" cy="43.5" r="4.6" fill="#1566D8" />
          <rect
            x="33"
            y="69"
            width="34"
            height="4.5"
            rx="2.25"
            fill="#63B4FF"
          />
        </>
      );

    case "link":
      return (
        <>
          <rect
            x="17"
            y="30"
            width="28"
            height="40"
            rx="6.5"
            fill={`url(#${gAccent})`}
          />
          <rect
            x="55"
            y="24"
            width="28"
            height="52"
            rx="6.5"
            fill="#FFFFFF"
            opacity="0.94"
          />
          <rect
            x="35.5"
            y="43"
            width="29"
            height="14"
            rx="7"
            fill="#0D9488"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
        </>
      );

    case "terminal":
      return (
        <>
          <rect
            x="15.5"
            y="19.5"
            width="69"
            height="61"
            rx="9.5"
            fill="#1A202B"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="2"
          />
          <path
            d="M30 39L44 50L30 61"
            stroke="#5CEAB6"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="50"
            y1="61"
            x2="68.5"
            y2="61"
            stroke="#FFFFFF"
            strokeWidth="6.2"
            strokeLinecap="round"
          />
        </>
      );

    case "kanban":
      return (
        <>
          <rect
            x="19.5"
            y="21.5"
            width="17.5"
            height="55"
            rx="5.5"
            fill={`url(#${gAccent})`}
          />
          <rect
            x="41.25"
            y="21.5"
            width="17.5"
            height="37"
            rx="5.5"
            fill="#FFFFFF"
          />
          <rect
            x="63"
            y="21.5"
            width="17.5"
            height="46.5"
            rx="5.5"
            fill={`url(#${gAccent})`}
          />
        </>
      );

    case "chart":
      return (
        <>
          <rect
            x="21.5"
            y="54"
            width="13.5"
            height="24.5"
            rx="4.5"
            fill="#BCEFE9"
          />
          <rect
            x="43.25"
            y="42"
            width="13.5"
            height="36.5"
            rx="4.5"
            fill="#E3FAF7"
          />
          <rect
            x="65"
            y="27.5"
            width="13.5"
            height="51"
            rx="4.5"
            fill="#FFFFFF"
          />
          <path
            d="M24 38L44 26L58 32L74 18"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );

    case "pen":
      return (
        <>
          <path
            d="M50 17.5L73.5 54L62 72H38L26.5 54L50 17.5Z"
            fill={`url(#${gAccent})`}
          />
          <line
            x1="50"
            y1="17.5"
            x2="50"
            y2="48"
            stroke="#D62646"
            strokeWidth="3.5"
          />
          <circle cx="50" cy="51" r="5" fill="#D62646" />
          <rect x="35" y="75" width="30" height="7" rx="3.5" fill="#FFFFFF" />
        </>
      );

    case "quill":
      return (
        <>
          <path
            d="M78 19.5C53.5 21.5 33 40 24 68L20 80.5L32.5 76.5C58.5 68 76 46 78 19.5Z"
            fill={`url(#${gAccent})`}
          />
          <path
            d="M32 68L63 37"
            stroke="#E36E16"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </>
      );

    case "helix":
      return (
        <>
          <path
            d="M32 21.5C32 38 68 38 68 50C68 62 32 62 32 78.5"
            stroke="#FFFFFF"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M68 21.5C68 38 32 38 32 50C32 62 68 62 68 78.5"
            stroke="#82E3FF"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <line
            x1="39"
            y1="30"
            x2="61"
            y2="30"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <line
            x1="39"
            y1="70"
            x2="61"
            y2="70"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      );

    case "bolt":
      return (
        <path
          d="M56 15.5L24.5 55H48L42 84.5L75.5 44H52L56 15.5Z"
          fill={`url(#${gAccent})`}
          strokeLinejoin="round"
        />
      );

    case "people":
      return (
        <>
          <circle cx="62" cy="36" r="10.5" fill="#BCE2FF" />
          <path
            d="M48 72C48 61.5 54.5 55 64 55C73.5 55 80 61.5 80 72V75H48V72Z"
            fill="#BCE2FF"
          />
          <circle cx="40" cy="38" r="12.5" fill={`url(#${gAccent})`} />
          <path
            d="M19 75C19 62.5 27.5 55 40 55C52.5 55 61 62.5 61 75V78H19V75Z"
            fill={`url(#${gAccent})`}
          />
        </>
      );
  }
}
