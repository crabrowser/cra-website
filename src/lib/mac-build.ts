/**
 * Which of Cra's two Mac builds a visitor needs. The user agent can't say: every Mac browser claims "Intel
 * Mac OS X". Chromium browsers give the chip through navigator.userAgentData; Safari and Firefox don't, so
 * they get the Apple silicon build and the pages also link the Intel one. Nothing is stored or sent.
 *
 * Imports nothing, so `node --test` runs it as it is.
 */
export type MacChip = "arm" | "intel" | "unknown";

/** The build for a chip, Apple silicon when the browser doesn't say: its file, and the field of `site` with its URL. */
export function macBuild(chip: MacChip) {
  return chip === "intel" ? ({ file: "Cra-Intel.dmg", link: "dmgIntelUrl" } as const) : ({ file: "Cra.dmg", link: "dmgUrl" } as const);
}

/** The part of navigator.userAgentData used here; TypeScript's DOM types don't have it. */
export type UserAgentData = { getHighEntropyValues(hints: string[]): Promise<{ architecture?: string }> };

export async function readMacChip(userAgentData: UserAgentData | undefined): Promise<MacChip> {
  try {
    const architecture = (await userAgentData?.getHighEntropyValues(["architecture"]))?.architecture;
    return architecture === "x86" ? "intel" : architecture === "arm" ? "arm" : "unknown";
  } catch {
    // The browser refused to say.
    return "unknown";
  }
}

let chip: MacChip = "unknown";
let reading = false;
const listeners = new Set<() => void>();

/** The chip as far as the page knows: "unknown" until the browser has answered. */
export function currentMacChip() {
  return chip;
}

/** Asks the browser once per page load, and tells `listener` when it answers. For useSyncExternalStore. */
export function subscribeMacChip(listener: () => void) {
  listeners.add(listener);
  if (!reading) {
    reading = true;
    void readMacChip((navigator as Navigator & { userAgentData?: UserAgentData }).userAgentData).then((answer) => {
      chip = answer;
      listeners.forEach((l) => l());
    });
  }
  return () => {
    listeners.delete(listener);
  };
}
