"use client";

import { IntentLink } from "@/components/site/intent-link";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/site/container";
import { LogoMark } from "@/components/site/logo";
import { site } from "@/content/site";
import { easelsMinVersion } from "@/content/boosts";
import { bounds, colorOf, installURL, ink, payloadOf, readEaselLink, type EaselItem, type FontStyle, type Palette, type SharedEasel } from "@/lib/easel-link";

type State = { status: "reading" } | { status: "none" } | { status: "ready"; easel: SharedEasel; payload: string };

/** The Easel in the address's #, read and drawn in the browser; nothing is sent anywhere. */
export function SharedEaselView() {
  const [state, setState] = useState<State>({ status: "reading" });

  useEffect(() => {
    let current = true;
    const read = async () => {
      const easel = await readEaselLink(window.location.hash);
      if (!current) return;
      setState(easel ? { status: "ready", easel, payload: payloadOf(window.location.hash) } : { status: "none" });
      document.title = `${easel ? easel.title : "Shared Easel"} - ${site.name}`;
    };
    read();
    window.addEventListener("hashchange", read);
    return () => {
      current = false;
      window.removeEventListener("hashchange", read);
    };
  }, []);

  if (state.status === "reading") return <Container className="min-h-[40vh] max-w-[1200px]" aria-busy="true" />;

  if (state.status === "none") {
    return (
      <Container className="flex max-w-[760px] flex-col gap-[16px]">
        <p className="caption text-black/50">Shared Easel</p>
        <h1 className="h2-display break-words">This link has no Easel in it</h1>
        <p className="p1-body max-w-[60ch] text-black/60">
          It may have been cut short when it was copied. Ask for the link again, or copy all of it this time.
        </p>
      </Container>
    );
  }

  const { easel, payload } = state;
  return (
    <Container className="flex max-w-[1200px] flex-col gap-[24px]">
      <div className="flex flex-wrap items-end justify-between gap-[16px]">
        <div className="flex flex-col gap-[8px]">
          <p className="caption text-black/50">Shared Easel</p>
          <p className="p1-body text-black/60">
            {easel.items.length} {easel.items.length === 1 ? "thing" : "things"} on it, shared from {site.name}.
          </p>
        </div>
        <div className="flex flex-col items-start gap-[6px] md:items-end">
          <a
            href={installURL(payload)}
            className="flex h-[48px] items-center gap-[10px] rounded-full bg-black pr-[22px] pl-[14px] text-[16px] text-white transition-colors hover:bg-black/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <LogoMark tone="mono" className="size-[22px] text-white" />
            Open in Cra
          </a>
          <p className="text-[13px] text-black/45">
            Keeps a copy you can change. Needs Cra {easelsMinVersion} or later.{" "}
            <IntentLink href="/download" className="underline decoration-black/25 underline-offset-[3px] hover:decoration-current">
              Get Cra
            </IntentLink>
          </p>
        </div>
      </div>
      <Canvas easel={easel} />
      <p className="p2-body text-black/50">
        Shared with <IntentLink href="/" className="text-black/80 underline underline-offset-4">{site.name}</IntentLink>, the open-source browser for Mac.
        The Easel isn&rsquo;t stored anywhere: everything on this page, pictures included, came from the link itself.
      </p>
    </Container>
  );
}

const pad = 56;

/** The easel as Cra's dark canvas draws it, scaled to the page's width. */
function Canvas({ easel }: { easel: SharedEasel }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    setWidth(el.getBoundingClientRect().width);
    return () => observer.disconnect();
  }, []);

  const b = bounds(easel.items);
  const titleHeight = easel.titleSize * 1.25 + 40;
  const innerWidth = b.width + pad * 2;
  const innerHeight = b.height + pad * 2 + titleHeight;
  const scale = width ? Math.min(1, width / innerWidth) : 0;

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden rounded-[20px] bg-[#161618]"
      style={{ height: scale ? innerHeight * scale : 320 }}
      role="img"
      aria-label={`${easel.title}: an Easel with ${easel.items.length} ${easel.items.length === 1 ? "thing" : "things"} on it`}
    >
      {scale ? (
        <div
          className="absolute top-0 left-1/2"
          style={{ width: innerWidth, height: innerHeight, transform: `translateX(-50%) scale(${scale})`, transformOrigin: "top center" }}
        >
          <h1
            className="absolute right-0 left-0 truncate px-[24px] text-center"
            style={{ top: pad * 0.6, color: "#fff", ...font(easel.titleStyle, easel.titleSize, true) }}
          >
            {easel.title}
          </h1>
          <div className="absolute" style={{ left: pad - b.x, top: pad + titleHeight - b.y }}>
            {easel.items.map((item, i) => (
              <Item key={i} item={item} palette={easel.palette} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Cra's four text looks (EaselCanvasView.font): its sans, a serif, a wide heavy sans, a bold mono. */
function font(style: FontStyle, size: number, title: boolean): CSSProperties {
  switch (style) {
    case "serif":
      return { fontFamily: 'ui-serif, "New York", Georgia, serif', fontWeight: 400, fontSize: size };
    case "wide":
      return { fontFamily: "system-ui, -apple-system, sans-serif", fontWeight: 800, fontStretch: "expanded", fontSize: size };
    case "mono":
      return { fontFamily: "ui-monospace, Menlo, monospace", fontWeight: 700, fontSize: size };
    default:
      return { fontFamily: "system-ui, -apple-system, sans-serif", fontWeight: title ? 700 : 500, fontSize: size };
  }
}

const place = (f: EaselItem["frame"]): CSSProperties => ({ position: "absolute", left: f.x, top: f.y, width: f.width, height: f.height });

function Item({ item, palette }: { item: EaselItem; palette: Palette }) {
  const f = item.frame;
  const color = colorOf(item, palette);
  // Shapes: filled at 75 % and stroked 2.5 pt in the same colour, round joins and caps (Easel.shapeStroke).
  const stroke = { stroke: color, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const svg = (children: React.ReactNode) => (
    <svg aria-hidden style={{ ...place(f), overflow: "visible" }} viewBox={`${f.x} ${f.y} ${Math.max(f.width, 0.01)} ${Math.max(f.height, 0.01)}`}>
      {children}
    </svg>
  );
  switch (item.kind) {
    case "text":
      return (
        <p
          style={{
            ...place(f),
            height: "auto",
            minHeight: f.height,
            width: item.fixedWidth ? f.width : "max-content",
            color: item.shade || item.color ? color : ink,
            whiteSpace: item.fixedWidth ? "pre-wrap" : "pre",
            lineHeight: 1.2,
            padding: 2,
            overflowWrap: "anywhere",
            ...font(item.style, item.size, false),
          }}
        >
          {item.text}
        </p>
      );
    case "rect":
      return svg(<rect x={f.x} y={f.y} width={f.width} height={f.height} fill={color} fillOpacity={0.75} {...stroke} />);
    case "ellipse":
      return svg(<ellipse cx={f.x + f.width / 2} cy={f.y + f.height / 2} rx={f.width / 2} ry={f.height / 2} fill={color} fillOpacity={0.75} {...stroke} />);
    case "arrow": {
      // Two flares at the tip, 45° off the line, min(32, 0.3 × length) long.
      const [ax, ay] = item.from, [bx, by] = item.to;
      const dx = ax - bx, dy = ay - by, length = Math.max(Math.hypot(dx, dy), 1), k = Math.min(32, 0.3 * length) / length;
      const flare = (angle: number) => `M ${bx + dx * k * Math.cos(angle) - dy * k * Math.sin(angle)} ${by + dx * k * Math.sin(angle) + dy * k * Math.cos(angle)} L ${bx} ${by}`;
      return svg(<path d={`M ${ax} ${ay} L ${bx} ${by} ${flare(Math.PI / 4)} ${flare(-Math.PI / 4)}`} fill="none" {...stroke} />);
    }
    case "draw":
      return svg(<polyline points={item.points.map((p) => p.join(",")).join(" ")} fill="none" {...stroke} />);
    case "picture":
      // eslint-disable-next-line @next/next/no-img-element
      return <img src={item.picture} alt={item.alt ?? ""} style={{ ...place(f), objectFit: "fill" }} />;
    case "link":
      return <LinkCard item={item} />;
    case "capture":
      return <CaptureCard item={item} />;
  }
}

/** Cra's link card (EaselCards.drawLink): the page's picture over a 59 pt black bar with its icon, title and ↗. */
function LinkCard({ item }: { item: Extract<EaselItem, { kind: "link" }> }) {
  const f = item.frame;
  const bar = Math.min(59, f.height);
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`${item.title ?? item.host}\n${item.url}`}
      style={place(f)}
      className="flex flex-col overflow-hidden rounded-[10px] border-[1.5px] border-[#686A6B] bg-black"
    >
      <span className="relative block flex-1 bg-[#686A6B]">
        {item.picture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.picture} alt="" className="absolute inset-0 size-full object-cover" />
        ) : null}
      </span>
      <span className="flex shrink-0 items-center gap-[15px] pr-[17.5px] pl-[17px]" style={{ height: bar }}>
        {item.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.icon} alt="" className="size-[26px] shrink-0 rounded-[4px]" />
        ) : (
          <span className="size-[26px] shrink-0" />
        )}
        <span className="min-w-0 flex-1 truncate text-[21px] font-medium text-[#D8D8D8]">{item.title ?? item.host}</span>
        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[8px] bg-[#1B1B1B]">
          <ArrowUpRight aria-hidden className="size-[20px] text-[#8C8C8C]" strokeWidth={2.5} />
        </span>
      </span>
    </a>
  );
}

/** Cra's capture card (EaselCards.drawCapture): the picture on a card; under the pointer, a bar with the page's title and ↗. */
function CaptureCard({ item }: { item: Extract<EaselItem, { kind: "capture" }> }) {
  const f = item.frame;
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      title={item.title ?? item.host}
      style={place(f)}
      className="group overflow-hidden rounded-[10px] border border-[#686A6B] bg-black"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.picture} alt={item.alt ?? item.title ?? ""} className="size-full object-contain" />
      {f.width > 80 && f.height > 48 ? (
        <span className="absolute right-[6px] bottom-[6px] left-[6px] hidden h-[36px] items-center gap-[6px] rounded-[8px] bg-[#252832] pr-[6px] pl-[12px] shadow-[0_1px_1.5px_rgba(0,0,0,0.17)] group-hover:flex">
          <span className="min-w-0 flex-1 truncate text-[14px] text-white">{item.title ?? item.host}</span>
          <span className="flex size-[23px] shrink-0 items-center justify-center rounded-[5px] bg-[rgba(246,246,246,0.11)]">
            <ArrowUpRight aria-hidden className="size-[13px] text-white/70" strokeWidth={2.5} />
          </span>
        </span>
      ) : null}
    </a>
  );
}
