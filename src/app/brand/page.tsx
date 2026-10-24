import { Download } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { AppIcon, LogoMark } from "@/components/site/logo";
import { brandColours, brandTile } from "@/components/site/brand-marks";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Brand assets",
  description: "Download the Cra logo as SVG in colour, mono and app icon form, with the colours and rules for using it.",
  path: "/brand",
});

const files = [
  { file: "cra-segments.svg", label: "Mark, colour", note: "Transparent background. For light surfaces." },
  { file: "cra-segments-mono.svg", label: "Mark, mono", note: "Single colour, inherits the text colour." },
  { file: "cra-segments-icon.svg", label: "App icon", note: "On the sand tile with a soft shadow." },
  { file: "cra-sticker-c.svg", label: "Sticker c·, colour", note: "Secondary mark." },
  { file: "cra-sticker-c-mono.svg", label: "Sticker c·, mono", note: "Secondary mark, single colour." },
  { file: "cra-sticker-c-icon.svg", label: "Sticker c·, app icon", note: "Secondary mark on the tile." },
] as const;

const swatches = [
  { name: "Blue", hex: brandColours.l1 },
  { name: "Green", hex: brandColours.l2 },
  { name: "Coral", hex: brandColours.l3 },
  { name: "Yellow", hex: brandColours.l4 },
  { name: "Sand", hex: brandTile.a },
  { name: "Cobalt", hex: "#2f55f0" },
];

export default function BrandPage() {
  return (
    <PageShell width="wide" eyebrow="Brand" title="Cra brand assets" lede="The mark, the colours and a few rules, for anyone writing about Cra or building something that links to it.">
      <JsonLd data={breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Brand assets", path: "/brand" }])} />
      <div className="grid gap-[14px] md:grid-cols-[1.2fr_1fr]">
        <section className="flex flex-wrap items-center justify-center gap-[32px] rounded-[20px] border border-black/10 bg-white p-[32px]">
          <AppIcon className="size-[128px] drop-shadow-[0_10px_20px_rgba(0,0,0,0.15)]" />
          <LogoMark className="size-[96px]" />
          <LogoMark tone="mono" className="size-[96px]" />
        </section>
        <section className="rounded-[20px] border border-black/10 bg-white p-[24px]">
          <h2 className="font-serif text-[26px] leading-none">Colours</h2>
          <ul className="mt-[16px] grid grid-cols-2 gap-[10px]">
            {swatches.map((s) => (
              <li key={s.name} className="flex items-center gap-[10px]">
                <span className="size-[28px] rounded-[8px] border border-black/10" style={{ background: s.hex }} />
                <span className="text-[14px]">{s.name}</span>
                <span className="caption ml-auto text-[11px] text-black/45 normal-case">{s.hex}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-[14px] rounded-[20px] border border-black/10 bg-white p-[24px] md:p-[28px]">
        <h2 className="font-serif text-[26px] leading-none">Files</h2>
        <ul className="mt-[14px] divide-y divide-black/8">
          {files.map((f) => (
            <li key={f.file} className="flex items-center gap-[14px] py-[12px]">
              <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[10px] border border-black/8 bg-[#f6f7fb]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/${f.file}`} alt="" width={28} height={28} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-[15px] font-medium">{f.label}</span>
                <span className="text-[13.5px] text-black/55">{f.note}</span>
              </span>
              <a href={`/brand/${f.file}`} download className="inline-flex h-[34px] shrink-0 items-center gap-2 rounded-full border border-black/10 px-[12px] text-[13px] hover:bg-black/5">
                <Download className="size-3.5" /> SVG
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="article mt-[48px] max-w-[760px]">
        <h2 className="!mt-0">Rules</h2>
        <ul>
          <li>Use the colour mark on light backgrounds and the mono mark on dark or busy ones. Keep the white edge; it is part of the mark.</li>
          <li>Do not recolour the segments, rotate the mark or add effects. The app icon already has the only shadow it needs.</li>
          <li>Leave clear space around the mark of at least a quarter of its width.</li>
          <li>Write the name as Cra, with one capital. In running text it needs no trademark symbol.</li>
          <li>Cra is an independent project and is not affiliated with The Browser Company or its browsers.</li>
        </ul>
      </div>
    </PageShell>
  );
}
