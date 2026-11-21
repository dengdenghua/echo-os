import { type CSSProperties, memo } from "react";
import { cn } from "@/lib/utils";
import { echoGlassIconSrc } from "@/core/icons/echo-glass-icons";
import "@/styles/echo-glass-icons.css";

export interface MacDockTrashProps {
  isFull?: boolean;
  itemCount?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Echo 废纸篓：液态玻璃图标族里的石墨色调垃圾桶。满时换成桶口露出纸团的
 * 版本，并在右上角显示数量。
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
        className="mac-dock-glass-plate echo-glass-surface"
        data-echo-tone="graphite"
        aria-hidden="true"
      >
        <img
          src={echoGlassIconSrc(full ? "trash-full" : "trash")}
          alt=""
          draggable={false}
          className={cn("echo-glass-object", full && "mac-trash-contents")}
        />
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
