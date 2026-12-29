import {
  Compass,
  Gamepad2,
  Layers,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";
import { FUTURE_INTERESTS } from "@/data/journey";
import { Reveal } from "./Reveal";

const INTEREST_ICONS: Record<string, LucideIcon> = {
  "software-engineering": TerminalSquare,
  "game-development": Gamepad2,
  "application-development": Layers,
  "technology-entrepreneurship": Compass,
};

export function FutureSection() {
  return (
    <section
      aria-labelledby="future-heading"
      className="relative border-t border-[#E8EEF9]/8 bg-[#0D1D32]/40 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#54E5D0]">
              05 / Direction
            </span>
            <h2
              id="future-heading"
              className="mt-2.5 font-heading text-[clamp(1.75rem,3vw,2.4rem)] font-medium tracking-[-0.02em] text-[#E8EEF9]"
            >
              Beyond Web Development
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.78] text-[#A0ADC2]">
              These disciplines represent my areas of interest and future
              learning direction — fields I am actively exploring as I grow as a
              developer.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FUTURE_INTERESTS.map((interest, idx) => {
            const Icon = INTEREST_ICONS[interest.id] ?? Compass;
            return (
              <Reveal key={interest.id} delayMs={idx * 60}>
                <div className="group flex h-full flex-col items-start rounded-2xl border border-[#E8EEF9]/10 bg-[#09182B]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#5596FF]/40 hover:bg-[#0D1D32]">
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#5596FF]/25 bg-[#5596FF]/10 text-[#5596FF] transition-colors group-hover:border-[#54E5D0]/35 group-hover:bg-[#54E5D0]/10 group-hover:text-[#54E5D0]">
                    <Icon className="h-5 w-5" strokeWidth={1.65} />
                  </div>
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#A0ADC2]/75">
                    {interest.tag}
                  </span>
                  <h3 className="mt-2 font-heading text-[16px] font-medium leading-[1.35] text-[#E8EEF9]">
                    {interest.title}
                  </h3>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
