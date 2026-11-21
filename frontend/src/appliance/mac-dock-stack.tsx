import { memo } from "react";
import { cn } from "@/lib/utils";
import { EchoVectorIcon } from "@/core/icons/echo-vector-icons";
import "@/styles/echo-glass-icons.css";

/**
 * Downloads stack in the right partition of the Dock, sharing the macOS
 * precision vector icon family with every other Dock app.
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
        className="mac-dock-glass-plate"
        data-echo-tone="ocean"
        aria-hidden="true"
      >
        <EchoVectorIcon
          icon="downloads"
          variant="square"
          className="mac-dock-glass-vector"
        />
      </span>
    </div>
  );
});
