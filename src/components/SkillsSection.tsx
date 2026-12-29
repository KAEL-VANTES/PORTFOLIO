import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Package,
  Server,
  Terminal,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { Reveal } from "./Reveal";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

const SKILL_ICONS: Record<string, LucideIcon> = {
  JavaScript: FileCode2,
  HTML: Globe,
  CSS: Layers,
  React: Cpu,
  "Next.js": Zap,
  "Node.js": Server,
  "REST API fundamentals": Globe,
  JSON: Braces,
  PostgreSQL: Database,
  Supabase: Database,
  Git: GitBranch,
  GitHub: GitBranch,
  "VS Code": Terminal,
  Vite: Zap,
  npm: Package,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-t border-[#E8EEF9]/8 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#54E5D0]">
                02 / Capabilities
              </span>
              <h2 className="mt-2.5 font-heading text-[clamp(1.75rem,3vw,2.4rem)] font-medium tracking-[-0.02em] text-[#E8EEF9]">
                Technical Skills
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#A0ADC2]">
              Core languages, frameworks, and tools I actively build and learn
              with.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <Reveal key={category.id} delayMs={idx * 70}>
                <article className="group flex h-full flex-col rounded-2xl border border-[#E8EEF9]/10 bg-[#0D1D32]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#54E5D0]/35 hover:bg-[#0D1D32]">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#54E5D0]/20 bg-[#54E5D0]/8 text-[#54E5D0] transition-colors group-hover:border-[#54E5D0]/40 group-hover:bg-[#54E5D0]/14">
                      <CategoryIcon className="h-5 w-5" strokeWidth={1.65} />
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#A0ADC2]/60">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-medium text-[#E8EEF9]">
                    {category.label}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#A0ADC2]">
                    {category.description}
                  </p>

                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-[#E8EEF9]/8 pt-5">
                    {category.items.map((skill) => {
                      const SkillIcon = SKILL_ICONS[skill] ?? Code2;
                      return (
                        <li
                          key={skill}
                          className="flex items-center gap-2.5 text-[14px] text-[#E8EEF9]/90"
                        >
                          <SkillIcon
                            className="h-3.5 w-3.5 shrink-0 text-[#5596FF]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
