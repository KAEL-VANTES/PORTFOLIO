"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  Globe,
  MapPin,
  MessageCircle,
  Zap,
} from "lucide-react";
import { getSocialItems, SITE_CONFIG } from "@/config/site";
import { Reveal } from "./Reveal";
import { SocialBrandIcon } from "./SocialIcons";

export function ContactSection() {
  const socials = getSocialItems();
  const [copyState, setCopyState] = useState<
    "idle" | "copied" | "failed"
  >("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const email = SITE_CONFIG.socials.email;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.socials.whatsappNumber.replace(/\D/g, "")}`;

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const scheduleCopyReset = () => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }
    resetTimer.current = setTimeout(() => setCopyState("idle"), 2000);
  };

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) {
      setCopyState("failed");
      scheduleCopyReset();
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }

    scheduleCopyReset();
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#E8EEF9]/8 py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-[#54E5D0]/5 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <Reveal className="hidden md:block">
            <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.2em] text-[#54E5D0]">
              06 / Contact
            </span>
            <h2 className="mt-2.5 font-heading text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.02em] text-[#E8EEF9]">
              Let&apos;s Build Something Together.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.78] text-[#A0ADC2]">
              I&apos;m always interested in connecting with people who are
              passionate about technology, software, and building meaningful
              digital products.
            </p>

            <ul className="mt-10 grid max-w-[46ch] gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {socials.map((item) => {
              const cardClass =
                "group flex items-center justify-between rounded-xl border border-[#E8EEF9]/10 bg-[#0D1D32]/65 px-4 py-3.5 transition-all duration-200 hover:border-[#54E5D0]/35 hover:bg-[#0D1D32]";

              const inner = (
                <>
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E8EEF9]/10 bg-[#09182B]/70 text-[#54E5D0] transition-colors group-hover:border-[#54E5D0]/35">
                      <SocialBrandIcon
                        name={item.key}
                        className="h-[19px] w-[19px]"
                      />
                    </span>
                    <div className="flex flex-col">
                      <span className="font-heading text-[14.5px] font-medium text-[#E8EEF9]">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#A0ADC2]">
                        {item.configured
                          ? "Available"
                          : "Pending configuration"}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-mono-tech text-xs text-[#A0ADC2] transition-transform group-hover:translate-x-0.5 group-hover:text-[#54E5D0]"
                  >
                    {item.configured ? "↗" : "—"}
                  </span>
                </>
              );

              if (item.href) {
                return (
                  <li key={item.key}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      className={cardClass}
                    >
                      {inner}
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.key}>
                  <div
                    title={item.tooltip}
                    className={`${cardClass} opacity-75`}
                  >
                    {inner}
                  </div>
                </li>
              );
            })}
            </ul>
          </Reveal>

          <Reveal delayMs={100}>
            <aside className="relative overflow-hidden rounded-2xl border border-[#E8EEF9]/12 bg-[#0D1D32]/75 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#54E5D0]/10 blur-3xl"
              />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#54E5D0]/25 bg-[#54E5D0]/10 px-3 py-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#54E5D0] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#54E5D0]" />
                  </span>
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[#54E5D0]">
                    Open for freelance &amp; web projects
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-[clamp(1.65rem,3vw,2.25rem)] font-medium tracking-[-0.02em] text-[#E8EEF9]">
                  Currently Available
                </h3>
                <p className="mt-3 max-w-[51ch] text-[15.5px] leading-[1.75] text-[#A0ADC2]">
                  I&apos;m actively looking for new opportunities to build modern
                  full-stack web apps, clean UIs, and automated business systems.
                </p>

                <dl className="mt-7 divide-y divide-[#E8EEF9]/10 border-y border-[#E8EEF9]/10">
                  <div className="flex items-center gap-3 py-3.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#54E5D0]" />
                    <dt className="w-28 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#A0ADC2]">
                      Location
                    </dt>
                    <dd className="ml-auto text-right text-[13.5px] text-[#E8EEF9]">
                      Hargeisa, Somalia
                    </dd>
                  </div>
                  <div className="flex items-center gap-3 py-3.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#54E5D0]" />
                    <dt className="w-28 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#A0ADC2]">
                      Timezone
                    </dt>
                    <dd className="ml-auto text-right text-[13.5px] text-[#E8EEF9]">
                      EAT (UTC+3)
                    </dd>
                  </div>
                  <div className="flex items-center gap-3 py-3.5">
                    <Zap className="h-4 w-4 shrink-0 text-[#54E5D0]" />
                    <dt className="w-28 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#A0ADC2]">
                      Response Time
                    </dt>
                    <dd className="ml-auto text-right text-[13.5px] text-[#E8EEF9]">
                      Within 24 hours
                    </dd>
                  </div>
                  <div className="flex items-center gap-3 py-3.5">
                    <Globe className="h-4 w-4 shrink-0 text-[#54E5D0]" />
                    <dt className="w-28 font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#A0ADC2]">
                      Focus
                    </dt>
                    <dd className="ml-auto text-right text-[13.5px] text-[#E8EEF9]">
                      Full-Stack Web Apps
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#54E5D0] px-5 py-3 font-heading text-[13.5px] font-medium text-[#09182B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6ef0dd]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#E8EEF9]/15 bg-[#09182B]/60 px-5 py-3 font-heading text-[13.5px] font-medium text-[#E8EEF9] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#54E5D0]/45 hover:text-[#54E5D0]"
                  >
                    {copyState === "copied" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span aria-live="polite">
                      {copyState === "copied"
                        ? "Copied!"
                        : copyState === "failed"
                          ? "Copy failed"
                          : "Copy Email"}
                    </span>
                  </button>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
