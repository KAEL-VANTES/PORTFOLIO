import { JOURNEY_STEPS } from "@/data/journey";
import { Reveal } from "./Reveal";

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative border-t border-[#E8EEF9]/8 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          {/* LEFT: Heading & editorial context */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#54E5D0]">
              04 / Progression
            </span>
            <h2 className="mt-2.5 font-heading text-[clamp(1.75rem,3vw,2.4rem)] font-medium tracking-[-0.02em] text-[#E8EEF9]">
              My Development Journey
            </h2>
            <p className="mt-5 max-w-[42ch] text-[15.5px] leading-[1.78] text-[#A0ADC2]">
              An intentional, step-by-step progression — moving from core web
              fundamentals toward modern full-stack engineering and emerging AI
              applications.
            </p>
          </Reveal>

          {/* RIGHT: Vertical Timeline */}
          <div className="relative pl-8 sm:pl-10">
            {/* Vertical hairline rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[11px] top-2 w-px bg-gradient-to-b from-[#54E5D0]/65 via-[#5596FF]/40 to-[#54E5D0]/15 sm:left-[13px]"
            />

            <ol className="space-y-6">
              {JOURNEY_STEPS.map((step, idx) => (
                <Reveal key={step.index} delayMs={idx * 55}>
                  <li className="group relative">
                    {/* Timeline node */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#54E5D0]/40 bg-[#09182B] transition-colors group-hover:border-[#54E5D0] sm:-left-10 sm:h-7 sm:w-7"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#54E5D0] transition-transform group-hover:scale-125" />
                    </span>

                    <div className="rounded-xl border border-[#E8EEF9]/10 bg-[#0D1D32]/65 px-6 py-5 transition-all duration-200 group-hover:border-[#54E5D0]/30 group-hover:bg-[#0D1D32]">
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#54E5D0]">
                          {step.phase}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#A0ADC2]/60">
                          {step.index}
                        </span>
                      </div>
                      <p className="font-heading text-[16.5px] font-medium leading-[1.45] text-[#E8EEF9]">
                        {step.title}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
