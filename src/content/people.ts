/**
 * The people the release notes thank, by the name they're credited under, and
 * their GitHub login, so a thank-you can carry their avatar. Built from the
 * authors of issues and pull requests on VictorKildahl/cra. People who reached
 * out on X or by email (Abhi Kanani, Rainatsu, …) have no entry and show by
 * name only. Add a contributor here the first time a release thanks them.
 */
export const people: Record<string, string> = {
  Anoninz: "Anoninz",
  Balajitechlabs: "Balajitechlabs",
  "Bas van Zanten": "Bas950",
  "Benjamin Wood": "benjaminwood",
  croax: "croax",
  Daddio: "DaddioTime",
  DaddioTime: "DaddioTime",
  Drazen: "drale2k",
  drale2k: "drale2k",
  franvz9: "franvz9",
  "Fred Blaise": "madchap",
  gritsp: "gritsp",
  Grigoriy: "STRENCH0",
  "Jake Allen": "jake-dev-99",
  "Jash Sayani": "jashsayani",
  "Jelena Jansson": "jelenajansson",
  jerry699: "jerry699",
  kcussiefil: "kcussiefil",
  "Kevin McKelvin": "kmckelvin",
  "Lee Crawfurd": "lcrawfurd",
  Markkojak: "Markkojak",
  "Markús Kötterheinrich": "markussk",
  "Matteo Cultrera": "matteo-alba",
  MbpMelborp: "MbpMelborp",
  "Michal Černý": "michalcerny",
  "Mike Gray": "mgray88",
  neolytic: "neolytic",
  "Peter Rojs": "peterrojs",
  prithsr: "prithsr",
  "Quinn Battersby": "qbattersby",
  quguai: "quguai",
  "Sagar Dagdu": "SagarSDagdu",
  sashkohristov: "sashkohristov",
  TearsOfCloud: "TearsOfCloud",
  Vidhanth: "Vidhanth",
  Wladimir: "vrubzov1957",
  "Yunus Johnson": "aiwaah",
  yrshkd: "yrshkd",
};

export type Person = { name: string; login: string };

const pattern = new RegExp(
  `(?<![\\p{L}\\p{N}@/_-])(${Object.keys(people)
    .sort((a, b) => b.length - a.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})(?![\\p{L}\\p{N}_-])`,
  "gu",
);

/** The people a piece of text thanks, in the order it names them, each once (aliases of one login count once). */
export function peopleIn(...texts: (string | undefined)[]): Person[] {
  const found = new Map<string, Person>();
  for (const text of texts) {
    for (const match of text?.matchAll(pattern) ?? []) {
      const login = people[match[1]];
      if (!found.has(login)) found.set(login, { name: match[1], login });
    }
  }
  return [...found.values()];
}

/** A GitHub avatar at `size` CSS pixels, fetched at twice that for Retina. */
export const avatarUrl = (login: string, size: number) => `https://avatars.githubusercontent.com/${login}?s=${size * 2}`;
