import { appIconResponse } from "@/lib/app-icon-image";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Apple touch icon. iOS rounds the corners itself, so the tile is square here. */
export default function AppleIcon() {
  return appIconResponse(180);
}
