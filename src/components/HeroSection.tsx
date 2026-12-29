import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ParticleSilhouette } from "./ParticleSilhouette";
import { PortraitFrame } from "./PortraitFrame";
import { Reveal } from "./Reveal";

export function HeroSection({ portraitExists }: { portraitExists: boolean }) {
  return (
    <section
      id="top"
      className="editorial-grid relative overflow-hidden pb-20 pt-14 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[480px] w-[480px] rounded-full bg-[#5596FF]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[520px] w-[520px] rounded-full bg-[#54E5D0]/8 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_auto] lg:gap-12">
        {/* LEFT COLUMN */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-px w-8 bg-[#54E5D0]/70 sm:inline-block"
            />
            <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.22em] text-[#54E5D0]">
              {SITE_CONFIG.roleLabel}
            </span>
          </div>

          <Reveal>
            <h1 className="font-[family-name:var(--font-nunito-sans)] text-[clamp(3.6rem,7.5vw,6.25rem)] font-normal uppercase leading-[1.06] tracking-[0.03em] text-[#54E5D0] antialiased">
              <span className="block">HI I&apos;M</span>
              <span className="block bg-gradient-to-r from-[#54E5D0] to-[#5596FF] bg-clip-text text-transparent">
                KAEL
              </span>
            </h1>
          </Reveal>

          <p className="mt-7 max-w-[54ch] text-[16.5px] leading-[1.8] text-[#A0ADC2] sm:text-[17.5px]">
            My name is Mohamed Abdi, a full stack developer in Somalia.
            Currently, I&apos;m passionate about digital experiences and solving
            problems.
          </p>

          <p className="mt-5 font-mono-tech text-[12.5px] tracking-[0.06em] text-[#E8EEF9]/85 sm:text-[13px]">
            {SITE_CONFIG.professionalTitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#54E5D0] px-6 py-3 font-heading text-[14px] font-medium tracking-[0.02em] text-[#09182B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6ef0dd] hover:shadow-[0_12px_30px_-10px_rgba(84,229,208,0.5)]"
            >
              <span>Explore My Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg border border-[#E8EEF9]/20 bg-[#0D1D32]/50 px-6 py-3 font-heading text-[14px] font-medium tracking-[0.02em] text-[#E8EEF9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#54E5D0]/50 hover:text-[#54E5D0]"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Portrait + Digital Particle Silhouette Halo */}
        <div className="relative flex items-center justify-center py-6 lg:py-8">
          <div className="pointer-events-none absolute -inset-10 sm:-inset-16 lg:-inset-20">
            <ParticleSilhouette className="h-full w-full" />
          </div>
          <div className="relative z-10">
            <PortraitFrame exists={portraitExists} variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
