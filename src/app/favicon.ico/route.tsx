import { appIconResponse } from "@/lib/app-icon-image";

/** Browsers ask for /favicon.ico on non-HTML documents such as the feed. Serve the icon as PNG. */
export function GET() {
  return appIconResponse(48);
}
