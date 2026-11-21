import { memo } from "react";
import { cn } from "@/lib/utils";
import { echoGlassIconSrc } from "@/core/icons/echo-glass-icons";
import "@/styles/echo-glass-icons.css";

/**
 * Downloads stack in the right partition of the Dock: the Echo Liquid Glass
 * tray on the ocean tone plate, matching every other Dock icon.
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
        className="mac-dock-glass-plate echo-glass-surface"
        data-echo-tone="ocean"
        aria-hidden="true"
      >
        <img
          src={echoGlassIconSrc("downloads")}
          alt=""
          draggable={false}
          className="echo-glass-object"
        />
      </span>
    </div>
  );
});
