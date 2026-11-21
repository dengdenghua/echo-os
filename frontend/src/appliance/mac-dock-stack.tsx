import { memo } from "react";
import { cn } from "@/lib/utils";
import { EchoGlyph } from "@/core/icons/echo-glyph-icons";
import "@/styles/echo-glass-icons.css";

/**
 * Downloads stack in the right partition of the Dock, on the same frosted
 * glass plate as every other Dock app.
 */
export const MacDockDownloadsStack = memo(function MacDockDownloadsStack({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={cn("mac-dock-stack-folder", className)}
      aria-label="下载"
      data-dock-stack
    >
      <span
        className="mac-dock-glass-plate echo-glass-plate"
        aria-hidden="true"
      >
        <EchoGlyph icon="downloads" className="echo-glass-symbol" />
      </span>
    </div>
  );
});
