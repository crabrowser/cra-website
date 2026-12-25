"use client";

import { useId, useState } from "react";
import { AppWindow, Clock, Columns2, Eye, FilePlus2, Layers, PanelTop, Search, TextCursorInput } from "lucide-react";
import { KeyCombo } from "@/components/site/kbd";
import { shortcutGroups, type Shortcut } from "@/content/shortcuts";
import type { Icon } from "@/components/site/visual-page";

/*
 * /shortcuts' keycap reference: one hairline card per menu, each row an action, its keys
 * and the words that run it from the command bar, with a box that narrows the list. With
 * JavaScript off every card shows, so the page still reads as a full reference.
 */

const icons: Record<string, Icon> = {
  File: FilePlus2,
  Edit: TextCursorInput,
  View: Eye,
  "Split view": Columns2,
  Tabs: PanelTop,
  Spaces: Layers,
  "History and windows": Clock,
  App: AppWindow,
};

/** What each glyph is called, so “shift” or “cmd” finds the shortcuts that use it. */
const keyNames: Record<string, string> = {
  "⌘": "command cmd",
  "⇧": "shift",
  "⌥": "option opt alt",
  "⌃": "control ctrl",
  "↑": "up arrow",
  "↓": "down arrow",
  "←": "left arrow",
  "→": "right arrow",
  "⌫": "delete backspace",
  "⎋": "escape esc",
};

const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const haystack = (s: Shortcut) =>
  [s.label, ...(s.say ?? []), s.keys.join(""), ...s.keys.map((k) => keyNames[k] ?? k)].join(" ").toLowerCase();

function Row({ s }: { s: Shortcut }) {
  return (
    <li className="flex items-start justify-between gap-[14px] border-b border-black/10 py-[11px] last:border-b-0">
      <div className="flex min-w-0 flex-col gap-[6px]">
        <span className="text-[15.5px] leading-[1.4] text-pretty text-black/80">{s.label}</span>
        {s.say?.length ? (
          <span className="flex flex-wrap gap-[4px]">
            <span className="sr-only">Command bar words:</span>
            {s.say.map((w) => (
              <span key={w} className="rounded-[6px] bg-black/[0.05] px-[7px] py-[1px] text-[12.5px] leading-[1.5] text-black/55">
                {w}
              </span>
            ))}
          </span>
        ) : null}
      </div>
      <div className="shrink-0 pt-[1px]">
        {s.keys.length > 0 ? (
          <KeyCombo keys={s.keys} />
        ) : (
          <span className="inline-flex h-7 items-center gap-[5px] rounded-md border border-dashed border-black/20 px-[8px] text-[12px] text-black/45">
            <Search aria-hidden className="size-[12px]" strokeWidth={2} />
            Command bar
          </span>
        )}
      </div>
    </li>
  );
}

export function ShortcutBoard() {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const q = query.trim().toLowerCase();
  const groups = shortcutGroups
    .map((g) => ({ ...g, items: q ? g.items.filter((s) => q.split(/\s+/).every((word) => haystack(s).includes(word))) : g.items }))
    .filter((g) => g.items.length > 0);
  const count = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="flex flex-col gap-[24px]">
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-[12px]">
        <label htmlFor={inputId} className="sr-only">
          Find a shortcut
        </label>
        <div className="relative w-full">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-[16px] size-[16px] -translate-y-1/2 text-black/40" strokeWidth={2} />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a shortcut: split, pin, shift…"
            autoComplete="off"
            spellCheck={false}
            className="h-[48px] w-full rounded-full border-[0.5px] border-black/20 bg-white/80 pr-[18px] pl-[42px] text-[16px] text-black/85 shadow-[0_1px_2px_rgb(0_0_0/0.04)] outline-none placeholder:text-black/35 focus-visible:border-black/40 focus-visible:ring-[3px] focus-visible:ring-black/10"
          />
        </div>
        <p aria-live="polite" className="flex flex-wrap items-center justify-center gap-x-[8px] gap-y-[4px] text-[13px] text-black/45">
          {q ? (
            <span>{count === 1 ? "1 shortcut" : `${count} shortcuts`} match</span>
          ) : (
            <>
              <span className="rounded-[6px] bg-black/[0.05] px-[7px] py-[1px] text-[12.5px] text-black/55">new tab</span>
              <span>Grey words run the action from the command bar.</span>
            </>
          )}
        </p>
      </div>

      {groups.length > 0 ? (
        <div className="gap-[14px] md:columns-2">
          {groups.map((g) => {
            const GroupIcon = icons[g.title] ?? AppWindow;
            return (
              <section
                key={g.title}
                id={slug(g.title)}
                aria-labelledby={`${slug(g.title)}-title`}
                className="mb-[10px] scroll-mt-[120px] break-inside-avoid rounded-[20px] border-[0.5px] border-black/20 bg-white/70 p-[18px] md:mb-[14px] md:p-[24px]"
              >
                <div className="flex items-center gap-[12px] pb-[6px]">
                  <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[10px] bg-black/[0.05] text-black/70">
                    <GroupIcon className="size-[18px]" strokeWidth={1.75} />
                  </span>
                  <h2 id={`${slug(g.title)}-title`} className="text-[18px] leading-[1.3] font-medium text-black/85">
                    {g.title}
                  </h2>
                  <span className="ml-auto text-[13px] text-black/40 tabular-nums">{g.items.length}</span>
                </div>
                <ul>
                  {g.items.map((s) => (
                    <Row key={s.label} s={s} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <p className="py-[40px] text-center text-[16px] text-black/55">
          No shortcut matches “{query.trim()}”.
        </p>
      )}
    </div>
  );
}
