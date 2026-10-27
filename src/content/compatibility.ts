/**
 * What works in Cra, checked in a copy of the release named in `testedOn`.
 * "untested" means nobody has tried it in Cra yet, not that it is broken.
 */

export type CompatStatus = "works" | "setup" | "untested" | "no";

export const compatStatuses: Record<CompatStatus, { label: string; dot: string }> = {
  works: { label: "Works", dot: "bg-[#4fbe7e]" },
  setup: { label: "Works after setup", dot: "bg-[#3f6df5]" },
  untested: { label: "Not tested yet", dot: "bg-[#f6c34a]" },
  no: { label: "Not supported", dot: "bg-black/25" },
};

export type CompatItem = { name: string; status: CompatStatus; body: string; link?: { label: string; href: string } };

export type CompatGroup = { title: string; items: readonly CompatItem[] };

export const testedOn = { version: "0.1.13", chromium: "156.0.8078.48", date: "27 October 2026" };

export const compatibility: readonly CompatGroup[] = [
  {
    title: "Password managers",
    items: [
      {
        name: "1Password",
        status: "setup",
        body: "Install the extension from the Chrome Web Store. The first time, 1Password asks you to trust Cra: in the 1Password app, open Settings → Browser → Connect to additional browsers and add Cra. Autofill and the inline menu then work as in Chrome.",
        link: { label: "1Password’s guide", href: "https://support.1password.com/additional-browsers/" },
      },
      {
        name: "KeePassXC",
        status: "untested",
        body: "Should work, not tried in Cra yet. Cra picks up the connections desktop apps set up for Chrome, which is how 1Password reaches its app. In KeePassXC, open Settings → Browser Integration, turn it on and tick Chrome. Then install KeePassXC-Browser from the Chrome Web Store and quit and reopen Cra. If it does not connect, open an issue.",
      },
      {
        name: "Bitwarden",
        status: "untested",
        body: "The extension installs from the Chrome Web Store and works on its own. Unlocking with the Bitwarden desktop app uses the same kind of connection as 1Password and should work, but has not been tried yet.",
      },
      {
        name: "Passwords saved in Cra",
        status: "works",
        body: "Cra saves passwords the way Chrome does, encrypted with a key kept in your macOS Keychain. Import brings them over from Chrome, Arc, Dia and other browsers.",
      },
    ],
  },
  {
    title: "Signing in",
    items: [
      {
        name: "Google accounts",
        status: "works",
        body: "Google accepts Cra as a browser, so Gmail, YouTube, Drive and “Sign in with Google” on other sites work. The “This browser or app may not be secure” message was fixed in Cra 0.1.5.",
      },
      {
        name: "Passkeys with Touch ID",
        status: "works",
        body: "Sites can create and use passkeys stored on your Mac, unlocked with Touch ID. You can also use a passkey on your phone by scanning a QR code, or a hardware security key.",
      },
      {
        name: "Passkeys in iCloud Keychain",
        status: "no",
        body: "Not yet. Using your iCloud Keychain passkeys needs a permission Apple grants each browser. Cra has asked Apple for it and will turn it on once it is approved.",
      },
      {
        name: "Work single sign-on",
        status: "works",
        body: "Kerberos and NTLM sign-ins (ADFS and similar) work when your company’s IT has set the allowed servers for Chrome or Edge. Cra reads that setting.",
      },
    ],
  },
  {
    title: "Extensions",
    items: [
      {
        name: "Chrome Web Store",
        status: "works",
        body: "Install extensions straight from the Chrome Web Store, load an unpacked folder, or bring them over from another Chromium browser. Like Chrome, Cra only runs Manifest V3 extensions.",
      },
      {
        name: "uBlock Origin",
        status: "no",
        body: "uBlock Origin is a Manifest V2 extension. Chromium removed support for those, so Chromium 156 refuses to load it and the Chrome Web Store no longer offers it. This is the same in Chrome, Edge and every browser on current Chromium.",
      },
      {
        name: "uBlock Origin Lite",
        status: "works",
        body: "The Manifest V3 version of uBlock Origin installs from the Chrome Web Store and runs with its default filter lists. Cra also blocks more than 22,000 ad and tracker domains on its own, with no extension needed.",
        link: { label: "How Cra blocks ads", href: "/privacy#blocking" },
      },
    ],
  },
  {
    title: "Video and streaming",
    items: [
      {
        name: "YouTube and everyday video",
        status: "works",
        body: "H.264, HEVC, VP9 and AV1 video and AAC and MP3 audio play, so YouTube, X, Instagram and video on news sites work. Cra builds its own copy of the engine to include these codecs.",
      },
      {
        name: "Protected video (Widevine)",
        status: "works",
        body: "Cra plays video protected with Widevine, the DRM streaming services use, at the same level as Chrome on a Mac. Chromium downloads the Widevine module from Google shortly after the first launch, so if a streaming site says playback isn’t supported right after installing, wait a minute and reload.",
      },
      {
        name: "Netflix, Spotify, Disney+, Prime Video",
        status: "untested",
        body: "These rely on Widevine, which works in Cra, but they have not been tried with a subscription yet. If one refuses to play, open an issue with the error it shows.",
      },
    ],
  },
];
