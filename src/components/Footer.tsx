import { FOOTER_NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { SocialIconBar } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-[#E8EEF9]/10 bg-[#071323] py-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div>
            <a
              href="#top"
              className="font-heading text-base font-medium tracking-[0.2em] text-[#E8EEF9] transition-colors hover:text-[#54E5D0]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-2.5 text-[14.5px] text-[#A0ADC2]">
              &ldquo;Building the future, one line of code at a time.&rdquo;
            </p>
          </div>

          <div className="flex flex-col items-center gap-5 md:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-[#A0ADC2]">
                {FOOTER_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#54E5D0]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <SocialIconBar size="sm" tooltipPosition="top" />
          </div>
        </div>

        <div className="mt-10 border-t border-[#E8EEF9]/8 pt-6 text-center md:flex md:items-center md:justify-between md:text-left">
          <p className="font-mono-tech text-[11.5px] tracking-[0.04em] text-[#A0ADC2]/75">
            &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="mt-2 font-mono-tech text-[11px] text-[#A0ADC2]/55 md:mt-0">
            {SITE_CONFIG.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}
