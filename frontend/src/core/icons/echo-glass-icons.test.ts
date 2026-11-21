import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ECHO_GLASS_ICON_IDS,
  ECHO_GLASS_TONES,
  TV_TILE_ICONS,
  echoGlassIconForApp,
  echoGlassIconSrc,
} from "./echo-glass-icons";

// Vitest runs from the frontend root; jsdom rewrites import.meta.url.
const publicDir = resolve(process.cwd(), "public");

describe("Echo Liquid Glass icon family", () => {
  it("ships an artwork file for every registered icon", () => {
    for (const id of ECHO_GLASS_ICON_IDS) {
      expect(existsSync(`${publicDir}${echoGlassIconSrc(id)}`), id).toBe(true);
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
