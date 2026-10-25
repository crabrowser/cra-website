import { Section } from "@/components/site/section";
import { StepIllustration } from "@/components/mockups/illustrations";
import { StepsScroller } from "./steps-scroller";
import { steps } from "@/content/site";

export function Steps() {
  return (
    <Section id="how-it-works" className="md:mt-[120px]">
      <h2 className="h2-display mx-auto max-w-[30ch] text-center">{steps.heading}</h2>
      <div className="mt-[36px] md:mt-[80px]">
        <StepsScroller
          items={steps.items.map((s) => ({
            number: s.number,
            title: s.title,
            body: s.body,
            picture: <StepIllustration kind={s.illustration} />,
          }))}
        />
      </div>
    </Section>
  );
}
