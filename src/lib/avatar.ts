/** The sizes `/avatar` serves, in pixels: everyone up to 56px on a Retina screen, and Company sponsors' logos. */
export const avatarPixels = [112, 192] as const;

/**
 * A GitHub avatar from this site (src/app/avatar), so visitors never load from GitHub. For people who aren't in a
 * release's avatar sheet: the current sponsors, and a contributor whose sheet hasn't been made yet.
 */
export const avatarPath = (login: string, pixels: (typeof avatarPixels)[number] = 112) => `/avatar/${pixels}/${login}`;

/** GitHub's address for a request to `/avatar`, or null when it isn't one of our sizes or can't be a login. */
export function avatarSource(size: string, login: string): string | null {
  if (!avatarPixels.some((p) => String(p) === size)) return null;
  if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(login)) return null;
  return `https://avatars.githubusercontent.com/${login}?s=${size}`;
}
