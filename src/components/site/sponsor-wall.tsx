import { SheetPicture } from "@/components/site/avatars";
import { getSponsors, type Sponsor } from "@/lib/sponsors";
import type { PictureSheet } from "@/lib/picture-sheet";
import { site, support } from "@/content/site";

/**
 * The public GitHub sponsors: Company sponsors as large logos first, everyone
 * else as avatars, both centred in the column. Avatars come from /avatar, so
 * visitors load them from crabrowser.app and never from GitHub. Hidden when there
 * is nobody to show.
 */
export async function SponsorWall() {
  const sponsors = await getSponsors();
  if (sponsors.length === 0) return null;
  const companies = sponsors.filter((s) => s.company);
  const people = sponsors.filter((s) => !s.company);
  const { sponsors: copy } = support;
  return (
    <div className="article">
      <h2 className="!mt-0">{copy.title}</h2>
      <p>{copy.body}</p>
      {companies.length > 0 && <SponsorList sponsors={companies} size={96} />}
      {people.length > 0 && <SponsorList sponsors={people} size={56} />}
      <p>
        <a href={site.sponsorUrl} target="_blank" rel="noreferrer">{copy.join}</a>
      </p>
    </div>
  );
}

/** Sponsors as avatars over their names, each linking to their GitHub profile. `sheet` holds the pictures, where there is one. */
export function SponsorList({ sponsors, size, sheet }: { sponsors: Sponsor[]; size: number; sheet?: PictureSheet }) {
  return (
    <ul className="!mt-[28px] !list-none !pl-0 flex flex-wrap justify-center gap-x-[4px] gap-y-[18px]">
      {sponsors.map((s) => (
        <li key={s.login} className="!mt-0">
          <a
            href={`https://github.com/${s.login}`}
            target="_blank"
            rel="noreferrer"
            title={`@${s.login}`}
            className="group flex flex-col items-center gap-[8px] !no-underline"
            style={{ width: size + 64 }}
          >
            <SheetPicture
              sheet={sheet}
              name={s.login}
              fallback={s.avatar}
              alt=""
              size={size}
              className={`bg-black/5 ring-1 ring-black/8 transition-transform group-hover:scale-[1.04] ${s.company ? "rounded-[28%]" : "rounded-full"}`}
            />
            <span className="w-full truncate text-center text-[14px] leading-[18px] text-black/70 group-hover:text-black/90">
              {s.name}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
