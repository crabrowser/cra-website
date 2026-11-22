/**
 * The people the release notes thank, by the name they're credited under, and
 * their GitHub login, so a thank-you can carry their avatar. Built from the
 * authors of issues and pull requests on VictorKildahl/cra. People who reached
 * out on X or by email (Abhi Kanani, Rainatsu, …) have no entry and show by
 * name only. Add a contributor here the first time a release thanks them.
 */
export const people: Record<string, string> = {
  "0xJeu": "0xJeu",
  "98719pear": "98719pear",
  "Aakef Khan": "keef-khan",
  "Abhishek Kanani": "isabhiii",
  adhiboud: "adhiboud",
  "Alexandre Bonefons": "CallMeAl3x",
  Alvin: "aliyens",
  "Ammiel Yawson": "AmmDuncan",
  "Andy Chong": "andychongyz",
  "Angga G. Pratama": "gxcodes",
  Anoninz: "Anoninz",
  "Anvith Reddy Nagulapally": "SpunkyMartian",
  Artik: "ArtikGod",
  Balajitechlabs: "Balajitechlabs",
  barish: "heyitsbarish",
  "Bas van Zanten": "Bas950",
  "Ben Breslow": "codeninjaben",
  "Ben Samuels-Kalow": "bensk",
  "Benjamin Wood": "benjaminwood",
  "Benoit Condaminet": "benconda",
  "Boris Smiyan": "borissmiyan",
  "Brady Sewall": "brady-sewall",
  chenchangzhong: "chenchangzhong",
  ckalantz: "ckalantz",
  "Craig Harman": "craigharman",
  croax: "croax",
  Daddio: "DaddioTime",
  DaddioTime: "DaddioTime",
  "Daniel McDonald": "github-daniel-mcdonald",
  "David Bismut": "dbismut",
  "Davide Conte": "davideconte",
  "Devi Prasad Tripathy": "deviBuilds",
  "Dhiren Sacher": "DHIRENSACHER",
  "Dom Bavetta": "dombavetta",
  drale2k: "drale2k",
  Drazen: "drale2k",
  "Elia Orsini": "elia-orsini",
  "Eric Krawczyk": "erickrawczyk",
  EzraNz: "EzraNz",
  Falchion: "falchion10",
  franvz9: "franvz9",
  "Fred Blaise": "madchap",
  "Gabriel Zanzotti": "SKOLZ",
  Grigoriy: "STRENCH0",
  gritsp: "gritsp",
  "Haoyang Wu": "LuckyWuuuuu",
  "Hritish Mahajan": "hritsh",
  "Igor Uvarov": "kuflash",
  ItsGreenFire: "ItsGreenFire",
  Jackson: "jajajajaja15",
  "Jaindu Charindith": "charindithjaindu",
  "Jake Allen": "jake-dev-99",
  "Jash Sayani": "jashsayani",
  "Jelena Jansson": "jelenajansson",
  jerry699: "jerry699",
  "John Lago": "johnlago",
  "johnklayton2001-arch": "johnklayton2001-arch",
  Kaiyo: "kaiyofan",
  kattza: "kattza",
  kcussiefil: "kcussiefil",
  "Kenzo G.": "hellov3an",
  "Kevin McKelvin": "kmckelvin",
  kolchanov: "kolchanov",
  "Kris Tartari": "kKr1Xx",
  "Lee Crawfurd": "lcrawfurd",
  Leon: "leonthinking",
  Lexatarg: "Lexatarg",
  "Luiz Gustavo Nogara": "nogara",
  Markkojak: "Markkojak",
  "Markús Kötterheinrich": "markussk",
  "Matteo Cultrera": "matteo-alba",
  MbpMelborp: "MbpMelborp",
  "Michal Černý": "michalcerny",
  "Mike Gray": "mgray88",
  "moe-halabia": "moe-halabia",
  "Monsieur-patate": "Monsieur-patate",
  "Moritz Frölich": "eimerreis",
  "Márk Bartalos": "bartalos86",
  "Nate Vick": "natevick",
  neolytic: "neolytic",
  "Nuwan Perera": "nuwanperera-me",
  "Németh Gábor": "erkage",
  Olegario: "Alcagoita",
  "Optrex-ActiMist": "Optrex-ActiMist",
  "Peter Nielsen": "morfarpeter",
  "Peter Rojs": "peterrojs",
  "Phil Bayer": "pbayer8",
  PKRH: "pkrh39",
  "Prime-Apps-Dev": "Prime-Apps-Dev",
  prithsr: "prithsr",
  ProTimmy: "ProTimmy",
  quguai: "quguai",
  "Quinn Battersby": "qbattersby",
  "rabbit-roger": "rabbit-roger",
  "Rafael Polanco": "rrpolanco",
  RaygekFox: "RaygekFox",
  "Rory": "Avangelista",
  "Sagar Dagdu": "SagarSDagdu",
  saivan: "saivan",
  Sam: "samfriedmaan",
  "Sam Wyness": "samwyness",
  sashkohristov: "sashkohristov",
  "Sayor Debbarma": "sayordebbarma",
  "Shubo Li": "Shubo176",
  Smartfridge457: "Smartfridge457",
  snecserc: "snecserc",
  "Sohail Ahmed": "idStar",
  stevearends: "stevearends",
  "Steven Yang": "yangchenyun",
  sugarbun: "sugarbun",
  TearsOfCloud: "TearsOfCloud",
  tenephor: "tenephor",
  TFConsult90: "TFConsult90",
  "Vamshi Krishna Bhoganadham": "vamshikrishna83",
  Vidhanth: "Vidhanth",
  VnctMgnr: "VnctMgnr",
  whyady: "whyady",
  Wladimir: "vrubzov1957",
  Xavi: "xjrcode",
  yrshkd: "yrshkd",
  "Yunus Johnson": "aiwaah",
  zombopanda: "zombopanda",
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
