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
import {
  TV_TILE_ICONS,
  echoGlassIconSrc,
  type TVTileIconKey,
} from "@/core/icons/echo-glass-icons";
import "@/styles/echo-glass-icons.css";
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

/** One glass object on its tone plate; the same art the desktop Dock uses. */
export function TVTileArt({ app }: { app: TVTileIconKey }) {
  const [failed, setFailed] = useState(false);
  const Symbol = symbols[app];
  const { icon, tone } = TV_TILE_ICONS[app];
  return (
    <span
      className="tv-tile-art echo-glass-surface"
      data-echo-tone={tone}
      data-art-unavailable={failed || undefined}
      aria-hidden="true"
    >
      <img
        className="tv-tile-object echo-glass-object"
        src={echoGlassIconSrc(icon)}
        alt=""
        draggable={false}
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
