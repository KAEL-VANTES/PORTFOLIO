import { PROJECTS } from "@/data/projects";
import { Reveal } from "./Reveal";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-t border-[#E8EEF9]/8 bg-[#0D1D32]/40 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#54E5D0]">
                03 / Work
              </span>
              <h2 className="mt-2.5 font-heading text-[clamp(1.75rem,3vw,2.4rem)] font-medium tracking-[-0.02em] text-[#E8EEF9]">
                Selected Projects
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#A0ADC2]">
              A curated collection of applications built to sharpen fundamentals
              in logic, state, and interface engineering.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto grid max-w-sm gap-7">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.number} delayMs={(idx % 3) * 80}>
              <article
                aria-label="Currently building and refining my first featured full-stack application, launching soon"
                className="group relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-2xl border border-[#E8EEF9]/10 bg-[#0D1D32]"
              >
                <div className="aspect-video w-full border-b border-[#E8EEF9]/8 bg-[#09182B]" />
                <div className="flex-1 p-6" />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center font-heading text-[15px] font-medium leading-relaxed text-[#E8EEF9] sm:opacity-0 sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                  Currently building and refining my first featured full-stack application, launching soon.
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
