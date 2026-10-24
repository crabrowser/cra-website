import { appIconResponse } from "@/lib/app-icon-image";

/** Manifest icon, 192px. */
export function GET() {
  return appIconResponse(192);
}
