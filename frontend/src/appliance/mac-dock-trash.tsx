import { type CSSProperties, memo } from "react";
import { cn } from "@/lib/utils";
import { EchoGlyph } from "@/core/icons/echo-glyph-icons";
import "@/styles/echo-glass-icons.css";

export interface MacDockTrashProps {
  isFull?: boolean;
  itemCount?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Echo 废纸篓：与其余 Dock 应用同一块磨砂玻璃底板。有内容时桶口亮起一点，
 * 并在右上角显示数量。
 */
export const MacDockTrash = memo(function MacDockTrash({
  isFull = false,
  itemCount = 0,
  className,
  style,
}: MacDockTrashProps) {
  const full = isFull || itemCount > 0;

  return (
    <div
      className={cn("mac-dock-trash", className)}
      style={style}
      data-dock-trash
      data-state={full ? "full" : "empty"}
      aria-label={full ? `废纸篓 (${itemCount} 项)` : "废纸篓"}
    >
      <span
        className="mac-dock-glass-plate echo-glass-plate"
        aria-hidden="true"
      >
        <EchoGlyph
          icon={full ? "trash-full" : "trash"}
          className="echo-glass-symbol"
        />
        {full && <span className="mac-trash-contents" />}
      </span>

      {/* 有内容时显示数量 */}
      {itemCount > 0 && (
        <span
          className="absolute -top-1 -right-1 z-10 grid min-w-4 h-4 place-items-center rounded-full border border-border bg-foreground px-1 text-[10px] font-semibold leading-none text-background shadow-sm pointer-events-none"
          aria-hidden="true"
        >
          {Math.min(itemCount, 99)}
        </span>
      )}
    </div>
  );
});
