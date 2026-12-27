import type { CSSProperties } from "react";

/**
 * Many small square pictures in one file, made by scripts/picture-sheets.mjs: a page that shows ninety
 * faces asks for one picture, not ninety, and none of them goes through Vercel's image optimiser.
 * The cells run left to right, top to bottom, in the order of `names`, on a grid as square as it gets.
 */
export type PictureSheet = {
  src: string;
  names: readonly string[];
  /** Empty space around each picture, as a share of its size, so one shown at 13.7px has no edge of its neighbour. */
  gutter?: number;
};

export const sheetColumns = (count: number) => Math.ceil(Math.sqrt(count));

/**
 * Places the whole sheet inside a `relative overflow-hidden` box so only `name`'s cell shows, whatever the
 * box's size. Null when the sheet doesn't hold it.
 */
export function sheetStyle(sheet: PictureSheet, name: string): CSSProperties | null {
  const index = sheet.names.indexOf(name);
  if (index < 0) return null;
  const columns = sheetColumns(sheet.names.length);
  const rows = Math.ceil(sheet.names.length / columns);
  const gutter = sheet.gutter ?? 0;
  const step = 1 + 2 * gutter;
  const percent = (n: number) => (n === 0 ? 0 : `${Number((n * 100).toFixed(4))}%`);
  return {
    position: "absolute",
    left: percent(-(index % columns) * step - gutter),
    top: percent(-Math.floor(index / columns) * step - gutter),
    width: percent(columns * step),
    height: percent(rows * step),
    maxWidth: "none",
  };
}
