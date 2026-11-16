import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/site/json-ld";
import { BenchmarkGrid } from "@/components/sections/benchmarks";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { benchmarksPage } from "@/content/benchmarks";

export const metadata = pageMetadata({
  title: "Benchmarks",
  description: "Cra against Helium, Arc and Dia on the same Mac: launch, new tabs, tab switching, memory, Speedometer and idle CPU, each the median of five runs.",
  path: "/benchmarks",
});

export default function BenchmarksPage() {
  return (
    <PageShell eyebrow={benchmarksPage.eyebrow} title={benchmarksPage.title} lede={benchmarksPage.lede} width="wide">
      <JsonLd data={[breadcrumbLd([{ name: "Cra", path: "/" }, { name: "Benchmarks", path: "/benchmarks" }])]} />
      <BenchmarkGrid />
    </PageShell>
  );
}
