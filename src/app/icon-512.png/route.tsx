import { appIconResponse } from "@/lib/app-icon-image";

/** Manifest icon, 512px. Also the logo referenced by structured data. */
export function GET() {
  return appIconResponse(512);
}
