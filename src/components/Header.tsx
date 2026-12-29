"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { SocialIconBar } from "./SocialIcons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-[#E8EEF9]/10 bg-[#09182B]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-[#09182B]/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto grid h-[74px] max-w-6xl grid-cols-[auto_1fr] items-center px-5 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        {/* LEFT: Brand */}
        <a
          href="#top"
          className="justify-self-start font-heading text-sm font-medium tracking-[0.2em] text-[#E8EEF9] transition-colors hover:text-[#54E5D0] sm:text-[15px]"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* CENTER: Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-heading text-[13.5px] font-medium tracking-[0.04em] text-[#A0ADC2] transition-colors duration-200 hover:text-[#54E5D0]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* RIGHT: Social icon-only bar + Mobile toggle */}
        <div className="flex items-center justify-self-end gap-2 sm:gap-3">
          <SocialIconBar
            size="sm"
            tooltipPosition="bottom"
            className="hidden sm:flex"
            emailTooltipText="Message on Gmail"
          />

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8EEF9]/10 bg-[#0D1D32]/60 text-[#E8EEF9] transition-colors hover:border-[#54E5D0]/40 hover:text-[#54E5D0] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile responsive navigation panel */}
      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#E8EEF9]/10 bg-[#09182B]/98 px-6 pb-6 pt-4 backdrop-blur-xl md:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2.5 font-heading text-base font-medium text-[#E8EEF9] transition-colors hover:bg-[#0D1D32] hover:text-[#54E5D0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 font-heading text-base font-medium text-[#54E5D0] transition-colors hover:bg-[#0D1D32]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div className="mt-5 flex items-center border-t border-[#E8EEF9]/10 pt-4 sm:hidden">
            <SocialIconBar
              size="md"
              tooltipPosition="top"
              emailTooltipText="Message on Gmail"
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
