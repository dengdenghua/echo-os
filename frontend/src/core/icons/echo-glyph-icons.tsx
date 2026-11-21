import {
  Activity,
  ArrowDownToLine,
  BookOpen,
  ChartLine,
  Clapperboard,
  Compass,
  Database,
  Dna,
  Feather,
  FilePlay,
  Flower2,
  Folder,
  HardDrive,
  Image,
  LayoutGrid,
  ListChecks,
  MessageCircle,
  Monitor,
  MonitorSmartphone,
  PenTool,
  Puzzle,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  SquareKanban,
  SquareTerminal,
  Trash2,
  Users,
  Volume2,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { EchoMark } from "@/components/brand/echo-mark";
import type { EchoGlassIconId } from "./echo-glass-icons";

/**
 * One professionally drawn monochrome line glyph per Echo app. Every surface
 * places it on the same frosted-glass plate, so colour comes from the
 * wallpaper rather than from the icons.
 */
export const ECHO_GLYPHS: Record<
  Exclude<EchoGlassIconId, "echo-brand">,
  LucideIcon
> = {
  play: Clapperboard,
  book: BookOpen,
  grid: LayoutGrid,
  monitor: Monitor,
  gear: Settings,
  search: Search,
  "play-file": FilePlay,
  picture: Image,
  speaker: Volume2,
  folder: Folder,
  puzzle: Puzzle,
  bag: ShoppingBag,
  globe: Compass,
  flower: Flower2,
  phone: Smartphone,
  database: Database,
  checklist: ListChecks,
  shield: ShieldCheck,
  pulse: Activity,
  chat: MessageCircle,
  drive: HardDrive,
  link: MonitorSmartphone,
  terminal: SquareTerminal,
  kanban: SquareKanban,
  chart: ChartLine,
  pen: PenTool,
  quill: Feather,
  helix: Dna,
  bolt: Zap,
  people: Users,
  downloads: ArrowDownToLine,
  trash: Trash2,
  "trash-full": Trash2,
};

export function EchoGlyph({
  icon,
  className,
  strokeWidth = 1.7,
}: {
  icon: EchoGlassIconId;
  className?: string;
  strokeWidth?: number;
}) {
  if (icon === "echo-brand") {
    return <EchoMark tone="light" className={className} aria-hidden />;
  }
  const Icon = ECHO_GLYPHS[icon];
  return (
    <Icon
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
    />
  );
}
