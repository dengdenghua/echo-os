/**
 * Echo Liquid Glass icon family — one set of artwork for every surface.
 *
 * Each icon is a transparent frosted-glass object (public/icons/echo/*.webp)
 * placed on a tone surface drawn in CSS (styles/echo-glass-icons.css). The
 * Dock, Launchpad, Spotlight, desktop shortcuts and the TV launcher all read
 * this registry, so one edit here re-tones every place an app appears.
 *
 * Tones group apps by job rather than decoration:
 *   brand    Echo itself, AI work and the app hub
 *   ocean    computers, devices and files
 *   lagoon   knowledge, data and the web
 *   coral    media playback and live activity
 *   amber    photos, approvals and creative writing
 *   violet   app collections, tasks and plugins
 *   graphite system settings and diagnostics
 */

export const ECHO_GLASS_TONES = [
  "brand",
  "ocean",
  "lagoon",
  "coral",
  "amber",
  "violet",
  "graphite",
] as const;
export type EchoGlassTone = (typeof ECHO_GLASS_TONES)[number];

export const ECHO_GLASS_ICON_IDS = [
  "echo-brand",
  "play",
  "book",
  "grid",
  "monitor",
  "gear",
  "search",
  "play-file",
  "picture",
  "speaker",
  "folder",
  "puzzle",
  "bag",
  "globe",
  "flower",
  "phone",
  "database",
  "checklist",
  "shield",
  "pulse",
  "chat",
  "drive",
  "link",
  "terminal",
  "kanban",
  "chart",
  "pen",
  "quill",
  "helix",
  "bolt",
  "people",
  "downloads",
  "trash",
  "trash-full",
] as const;
export type EchoGlassIconId = (typeof ECHO_GLASS_ICON_IDS)[number];

export type EchoGlassIcon = { icon: EchoGlassIconId; tone: EchoGlassTone };

export function echoGlassIconSrc(icon: EchoGlassIconId): string {
  return `/icons/echo/${icon}.webp`;
}

const glass = (icon: EchoGlassIconId, tone: EchoGlassTone): EchoGlassIcon => ({
  icon,
  tone,
});

/** Desktop app ids (`system:*`, `echo:<route>`) mapped to their glass icon. */
const DESKTOP_APP_ICONS: Record<string, EchoGlassIcon> = {
  "system:finder": glass("folder", "ocean"),
  "system:files": glass("folder", "ocean"),
  "system:launchpad": glass("grid", "violet"),
  "system:app-store": glass("bag", "brand"),
  "system:tasks": glass("checklist", "violet"),
  "system:decision-inbox": glass("shield", "amber"),
  "system:activity-monitor": glass("pulse", "coral"),
  "system:settings": glass("gear", "graphite"),
  "echo:/workspace/realtime/new": glass("chat", "brand"),
  "echo:/browser": glass("globe", "lagoon"),
  "echo:/photos": glass("flower", "amber"),
  "echo:/storage-center": glass("drive", "ocean"),
  "echo:/device-link": glass("link", "lagoon"),
  "echo:/phone-mirror": glass("phone", "ocean"),
  "echo:/workspace/knowledge": glass("book", "lagoon"),
  "echo:/hub": glass("bag", "brand"),
  "echo:/workspace/store": glass("bag", "brand"),
  "echo:/workspace/observability": glass("terminal", "graphite"),
  "echo:/workspace": glass("gear", "graphite"),
  "echo:/workspace/storage": glass("database", "lagoon"),
  "echo:/workspace/projects": glass("kanban", "violet"),
  "echo:/workspace/paper-trading": glass("chart", "lagoon"),
  "echo:/workspace/design": glass("pen", "coral"),
  "echo:/workspace/narrative": glass("quill", "amber"),
  "echo:/workspace/evolution": glass("helix", "brand"),
  "echo:/workspace/intelligence": glass("bolt", "amber"),
  "echo:/workspace/community": glass("people", "ocean"),
};

/** Query strings select a surface inside an app, never a different app. */
function normalizeAppId(appId: string): string {
  const query = appId.indexOf("?");
  return query === -1 ? appId : appId.slice(0, query);
}

export function echoGlassIconForApp(
  appId: string | undefined,
): EchoGlassIcon | undefined {
  if (!appId) return undefined;
  return DESKTOP_APP_ICONS[normalizeAppId(appId)];
}

/**
 * TV launcher tiles. Tones are arranged so neighbours never repeat, across a
 * row or down a column of the default two-row home.
 */
export const TV_TILE_ICONS = {
  echo: glass("echo-brand", "brand"),
  library: glass("play", "coral"),
  knowledge: glass("book", "lagoon"),
  apps: glass("grid", "violet"),
  computer: glass("monitor", "ocean"),
  settings: glass("gear", "graphite"),
  search: glass("search", "ocean"),
  file: glass("play-file", "violet"),
  wallpaper: glass("picture", "amber"),
  device: glass("speaker", "graphite"),
  sources: glass("folder", "lagoon"),
  plugins: glass("puzzle", "coral"),
} as const satisfies Record<string, EchoGlassIcon>;
export type TVTileIconKey = keyof typeof TV_TILE_ICONS;
