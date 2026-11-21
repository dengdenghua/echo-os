import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { createElement } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  ECHO_GLASS_ICON_IDS,
  ECHO_GLASS_TONES,
  TV_TILE_ICONS,
  echoGlassIconForApp,
  type TVTileIconKey,
} from "./echo-glass-icons";
import { EchoGlyph } from "./echo-glyph-icons";
import { tvTileArtSrc } from "@/app/tv/tile-art";

// Vitest runs from the frontend root; jsdom rewrites import.meta.url.
const publicDir = resolve(process.cwd(), "public");

describe("Echo glass glyph icon family", () => {
  it("draws a line symbol for every registered icon", () => {
    for (const id of ECHO_GLASS_ICON_IDS) {
      const { container, unmount } = render(
        createElement(EchoGlyph, { icon: id }),
      );
      expect(container.querySelector("svg"), id).toBeInTheDocument();
      unmount();
    }
  });

  it("ships scene artwork for every TV tile", () => {
    for (const key of Object.keys(TV_TILE_ICONS) as TVTileIconKey[]) {
      expect(existsSync(`${publicDir}${tvTileArtSrc(key)}`), key).toBe(true);
    }
  });

  it("maps desktop apps by route and ignores the surface query", () => {
    expect(echoGlassIconForApp("system:finder")).toEqual({
      icon: "folder",
      tone: "ocean",
    });
    expect(
      echoGlassIconForApp("echo:/workspace/storage?surface=company"),
    ).toEqual({ icon: "database", tone: "lagoon" });
    expect(echoGlassIconForApp("native:org.example.app")).toBeUndefined();
    expect(echoGlassIconForApp(undefined)).toBeUndefined();
  });

  it("never repeats a tone between neighbouring TV tiles", () => {
    const rows = [
      ["echo", "library", "knowledge", "apps", "computer", "settings"],
      ["search", "file", "wallpaper", "device", "sources", "plugins"],
    ] as const;
    for (const row of rows) {
      for (let i = 1; i < row.length; i += 1) {
        expect(TV_TILE_ICONS[row[i]!].tone).not.toBe(
          TV_TILE_ICONS[row[i - 1]!].tone,
        );
      }
    }
    rows[0].forEach((key, column) => {
      expect(TV_TILE_ICONS[rows[1][column]!].tone).not.toBe(
        TV_TILE_ICONS[key].tone,
      );
    });
    for (const { tone } of Object.values(TV_TILE_ICONS)) {
      expect(ECHO_GLASS_TONES).toContain(tone);
    }
  });
});
