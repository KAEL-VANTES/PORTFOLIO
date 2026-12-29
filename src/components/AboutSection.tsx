import { ABOUT_TECHNOLOGIES } from "@/data/skills";
import { PortraitFrame } from "./PortraitFrame";
import { Reveal } from "./Reveal";

export function AboutSection({ portraitExists }: { portraitExists: boolean }) {
  return (
    <section
      id="about"
      className="relative border-t border-[#E8EEF9]/8 bg-[#0D1D32]/45 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-12 flex items-center gap-5">
            <h2 className="shrink-0 font-heading text-[clamp(1.6rem,2.6vw,2.15rem)] font-medium tracking-[-0.015em] text-[#E8EEF9]">
              <span className="mr-2 font-mono-tech text-[#54E5D0]">/</span>
              about me
            </h2>
            <span
              aria-hidden="true"
              className="h-px flex-1 max-w-md bg-gradient-to-r from-[#54E5D0]/45 via-[#E8EEF9]/15 to-transparent"
            />
          </div>
        </Reveal>

        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:gap-20">
          {/* LEFT: Editorial Biography + Tech List */}
          <Reveal className="max-w-[60ch]">
            <div className="space-y-5 text-[16px] leading-[1.82] text-[#A0ADC2] sm:text-[16.5px]">
              <p>
                I&apos;m currently a full stack developer and i can built apps too,
                still i am learning I&apos;m working toward becoming a professional
                software engineer.
              </p>
              <p>
                My journey began with web development, where I developed
                practical experience with JavaScript, React, Next.js, and
                Node.js.
              </p>
              <p>
                I&apos;m growing and i love building things and solving problems
                specially the hard one because i love taking challenge
              </p>
              <p>
                In my free time instead of playing games i am learning a game
                development because there is no game i feeling satisfied playing
                it.
              </p>
            </div>

            <div className="mt-9">
              <p className="mb-4 text-[15px] font-medium text-[#E8EEF9]">
                Technologies I&apos;ve been working with:
              </p>
              <ul className="grid max-w-md grid-cols-2 gap-x-8 gap-y-2.5">
                {ABOUT_TECHNOLOGIES.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-2.5 font-mono-tech text-[13px] tracking-[0.02em] text-[#A0ADC2]"
                  >
                    <svg
                      viewBox="0 0 8 8"
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 text-[#54E5D0]"
                      fill="currentColor"
                    >
                      <polygon points="0,0 8,4 0,8" />
                    </svg>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* RIGHT: Editorial 4:5 Portrait */}
          <Reveal
            delayMs={120}
            className="hidden justify-center md:flex lg:justify-end"
          >
            <PortraitFrame exists={portraitExists} variant="about" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
