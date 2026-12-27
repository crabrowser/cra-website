import type { Person } from "@/content/people";
import avatarSheets from "@/content/sheets/avatars.json";
import { avatarPath } from "@/lib/avatar";
import { sheetStyle, type PictureSheet } from "@/lib/picture-sheet";

/** The picture with everyone a release thanks (scripts/picture-sheets.mjs), once it has been made. */
export const avatarSheet = (version: string): PictureSheet | undefined => (avatarSheets as Record<string, PictureSheet>)[version];

/**
 * One picture out of a sheet, `size` pixels square; `className` shapes the box. Without a sheet, or when the
 * sheet doesn't hold `name`, it loads `fallback` instead.
 */
export function SheetPicture({ sheet, name, fallback, alt, size, className }: { sheet?: PictureSheet; name: string; fallback: string; alt: string; size: number; className?: string }) {
  const cell = sheet && sheetStyle(sheet, name);
  return (
    <span className={`relative block shrink-0 overflow-hidden ${className ?? ""}`} style={{ width: size, height: size }}>
      {cell ? (
        // eslint-disable-next-line @next/next/no-img-element -- a ready-made file; Vercel bills each optimised one
        <img src={sheet.src} alt={alt} loading="lazy" decoding="async" style={cell} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- as above
        <img src={fallback} alt={alt} width={size} height={size} loading="lazy" decoding="async" className="size-full" />
      )}
    </span>
  );
}

/**
 * GitHub avatars of the people a thank-you names, overlapping like a stack.
 * Each links to their profile. The pictures come from this site, never from
 * GitHub, as on /support.
 */
export function Avatars({ people, version, size = 24, className }: { people: readonly Person[]; version: string; size?: number; className?: string }) {
  if (people.length === 0) return null;
  return (
    <span className={`inline-flex shrink-0 items-center align-middle ${className ?? ""}`}>
      {people.map((p, i) => (
        <a
          key={p.login}
          href={`https://github.com/${p.login}`}
          target="_blank"
          rel="noreferrer"
          title={`${p.name} (@${p.login})`}
          className="relative rounded-full ring-2 ring-background transition-transform hover:z-10 hover:scale-110"
          style={{ marginLeft: i === 0 ? 0 : -Math.round(size / 4) }}
        >
          <SheetPicture sheet={avatarSheet(version)} name={p.login} fallback={avatarPath(p.login)} alt={p.name} size={size} className="rounded-full bg-black/5" />
        </a>
      ))}
    </span>
  );
}

/** Everyone a release thanks, each a small face with their whole name beside it: short enough for a release with a hundred people. */
export function PeopleList({ people, version, className }: { people: readonly Person[]; version: string; className?: string }) {
  return (
    <ul className={`flex flex-wrap justify-center gap-x-[18px] gap-y-[10px] ${className ?? ""}`}>
      {people.map((p) => (
        <li key={p.login} className="max-w-full">
          <a href={`https://github.com/${p.login}`} target="_blank" rel="noreferrer" title={`@${p.login}`} className="group flex items-center gap-[7px]">
            <SheetPicture
              sheet={avatarSheet(version)}
              name={p.login}
              fallback={avatarPath(p.login)}
              alt=""
              size={24}
              className="rounded-full bg-black/5 ring-1 ring-black/8 transition-transform group-hover:scale-[1.04]"
            />
            <span className="truncate text-[14px] leading-[20px] text-black/70 group-hover:text-black/90">{p.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
