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
  type TVTileIconKey,
} from "@/core/icons/echo-glass-icons";
import { EchoVectorIcon } from "@/core/icons/echo-vector-icons";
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

/** Precision vector tile art; the same family the desktop Dock uses. */
export function TVTileArt({ app }: { app: TVTileIconKey }) {
  const Symbol = symbols[app];
  const { icon, tone } = TV_TILE_ICONS[app];
  return (
    <span
      className="tv-tile-art echo-glass-surface"
      data-echo-tone={tone}
      aria-hidden="true"
    >
      <EchoVectorIcon icon={icon} variant="wide" className="tv-tile-object" />
      {Symbol ? (
        <Symbol className="tv-art-outline" focusable="false" />
      ) : (
        <span className="tv-art-outline tv-art-brand" />
      )}
    </span>
  );
}
