"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { abTests, assignVariant, variantScript, type AbTestName, type Variant } from "@/lib/ab-tests";

/** React warns about rendered <script>s; the client renders this one inert (Next's InlineScript pattern). */
function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Sends a Phantom event, waiting up to ten seconds for the script if it hasn't loaded yet. */
function track(name: string, data: Record<string, string>) {
  let tries = 0;
  const send = () => {
    if (window.phantomAnalytics) window.phantomAnalytics.track(name, data);
    else if (++tries < 20) setTimeout(send, 500);
  };
  send();
}

/**
 * One A/B test on the page (lib/ab-tests.ts has how tests work and are read): shows `a` or `b`
 * (nothing, when `b` is left out) and records one view per page load. Two <AbTest>s must not be nested:
 * the CSS reads the nearest-or-any ancestor's `data-ab`.
 */
export function AbTest({
  test,
  id = `ab-${test}`,
  as: Tag = "div",
  className,
  a,
  b,
}: {
  test: AbTestName;
  id?: string;
  as?: "div" | "span";
  className?: string;
  a: ReactNode;
  b?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  // After a client-side navigation the inline script hasn't run: pick before the paint instead.
  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !el.dataset.ab) el.dataset.ab = assignVariant(test);
  }, [test]);

  // One view per page load, on either side.
  useEffect(() => {
    const variant = ref.current?.dataset.ab as Variant | undefined;
    const { viewEvent, viewProp } = abTests[test];
    if (variant) track(viewEvent, { [viewProp]: variant });
  }, [test]);

  return (
    <Tag id={id} ref={ref as never} data-ab-test={test} className={`group/ab ${className ?? ""}`} suppressHydrationWarning>
      <InlineScript html={variantScript(test, id)} />
      <Tag className="group-data-[ab=b]/ab:hidden">{a}</Tag>
      {b !== undefined && <Tag className="hidden group-data-[ab=b]/ab:contents">{b}</Tag>}
    </Tag>
  );
}
