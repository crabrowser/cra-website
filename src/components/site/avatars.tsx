import Image from "next/image";
import { avatarSize, avatarUrl, type Person } from "@/content/people";

/**
 * GitHub avatars of the people a thank-you names, overlapping like a stack.
 * Each links to their profile. Through next/image, so visitors load them from
 * crabrowser.app and never from GitHub, as on /support.
 */
export function Avatars({ people, size = 24, className }: { people: readonly Person[]; size?: number; className?: string }) {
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
          <Image
            src={avatarUrl(p.login)}
            alt={p.name}
            width={avatarSize}
            height={avatarSize}
            className="rounded-full bg-black/5"
            style={{ width: size, height: size }}
          />
        </a>
      ))}
    </span>
  );
}
