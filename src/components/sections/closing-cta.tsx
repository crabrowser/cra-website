import { DownloadButton } from "@/components/site/download-button";
import { closing } from "@/content/site";

/**
 * Serif question, then the brand-coloured glow rising from the bottom. On
 * desktop the sticky DownloadDock comes to rest on this arc, so the arc's
 * apex sits one dock height (140px) above the section's end. Phones and tablets get
 * their own pill here because the dock is static there.
 */
export function ClosingCta() {
  return (
    <section id="closing" className="relative">
      <h2 className="h2-display mx-auto mt-[64px] mb-[24px] max-w-[760px] px-[20px] text-center text-black md:px-0 lg:mt-[150px] lg:mb-[100px]">
        {closing.heading}
      </h2>
      <div className="relative h-[320px] overflow-hidden lg:h-[300px]">
        <div
          aria-hidden
          className="absolute left-1/2 top-[60px] aspect-[2034/978] w-[220vw] -translate-x-1/2 rounded-[50%] blur-[2px] lg:top-[160px] md:w-[max(154vw,1800px)] lg:w-[max(141vw,1400px)]"
          style={{
            backgroundImage: "linear-gradient(180deg, var(--hero-pale) 0%, var(--hero-light) 10%, var(--hero) 30%)",
            boxShadow: "0 -20px 60px -10px color-mix(in srgb, var(--hero) 30%, transparent)",
          }}
        />
        <div className="absolute inset-x-0 top-[116px] flex justify-center lg:hidden">
          <DownloadButton place="closing" label={closing.cta} withNote trustLine intelLink />
        </div>
      </div>
    </section>
  );
}
