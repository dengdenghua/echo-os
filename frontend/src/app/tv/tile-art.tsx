import { useState } from "react";
import {
  BookOpen,
  Clapperboard,
  FilePlay,
  FolderOpen,
  Puzzle,
  Search,
  Volume2,
  Wallpaper,
  LayoutGrid,
  Monitor,
  Settings,
} from "lucide-react";
import type { TVTileIconKey } from "@/core/icons/echo-glass-icons";
import "./tile-art.css";

const symbols: Record<TVTileIconKey, typeof Search | null> = {
  echo: null,
  library: Clapperboard,
  knowledge: BookOpen,
  apps: LayoutGrid,
  computer: Monitor,
  settings: Settings,
  search: Search,
  file: FilePlay,
  wallpaper: Wallpaper,
  device: Volume2,
  sources: FolderOpen,
  plugins: Puzzle,
};

/** Full-bleed scene artwork (public/tv/tiles), Apple TV style. */
export function tvTileArtSrc(app: TVTileIconKey): string {
  return `/tv/tiles/${app}.webp`;
}

/**
 * Each TV app tile is one scene from the Echo sculpture series: a single
 * object on a calm shoreline. The line symbol is kept for high-contrast mode
 * and as the fallback if the artwork cannot load.
 */
export function TVTileArt({ app }: { app: TVTileIconKey }) {
  const [failed, setFailed] = useState(false);
  const Symbol = symbols[app];
  return (
    <span
      className="tv-tile-art"
      data-tile={app}
      data-art-unavailable={failed || undefined}
      aria-hidden="true"
    >
      <img
        className="tv-tile-object"
        src={tvTileArtSrc(app)}
        alt=""
        draggable={false}
        decoding="async"
        onError={() => setFailed(true)}
      />
      {Symbol ? (
        <Symbol className="tv-art-outline" focusable="false" />
      ) : (
        <span className="tv-art-outline tv-art-brand" />
      )}
    </span>
  );
}
