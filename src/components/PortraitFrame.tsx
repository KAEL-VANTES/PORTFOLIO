import Image from "next/image";
import { SITE_CONFIG, withBasePath } from "@/config/site";

interface PortraitFrameProps {
  exists: boolean;
  variant: "hero" | "about";
}

export function PortraitFrame({ exists, variant }: PortraitFrameProps) {
  const isHero = variant === "hero";

  const sizeClass = isHero
    ? "w-[min(340px,88vw)] sm:w-[350px] lg:w-[380px] aspect-square"
    : "w-[250px] sm:w-[280px] lg:w-[300px] aspect-square";
  const portraitSrc = isHero
    ? SITE_CONFIG.heroPortraitSrc
    : SITE_CONFIG.aboutPortraitSrc;

  return (
    <div className={`relative ${sizeClass} shrink-0`}>
      {/* Main portrait container */}
      <div
        className={`relative h-full w-full overflow-hidden rounded-full bg-transparent shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] ${
          isHero ? "" : "border border-[#E8EEF9]/12"
        }`}
      >
        {exists ? (
          <Image
            src={withBasePath(portraitSrc)}
            alt={SITE_CONFIG.portraitAlt}
            fill
            sizes="(max-width: 640px) 300px, (max-width: 1024px) 350px, 380px"
            className="h-full w-full object-cover object-center"
            style={{ objectPosition: "50% 50%" }}
            priority={isHero}
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-end overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,rgba(84,229,208,0.12),rgba(13,29,50,0.92)_62%,#09182B)] px-6 pb-7 pt-10 text-center">
            {/* Minimal abstract silhouette frame until real photo is added */}
            <svg
              viewBox="0 0 240 290"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-5 mx-auto h-[72%] w-auto opacity-80"
            >
              <defs>
                <linearGradient id={`kv-sil-${variant}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#54E5D0" stopOpacity="0.42" />
                  <stop offset="65%" stopColor="#5596FF" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#09182B" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="120"
                cy="92"
                r="42"
                fill="none"
                stroke={`url(#kv-sil-${variant})`}
                strokeWidth="1.2"
                strokeDasharray="3 5"
              />
              <circle
                cx="120"
                cy="92"
                r="31"
                fill={`url(#kv-sil-${variant})`}
                opacity="0.35"
              />
              <path
                d="M42 268 C46 196, 82 162, 120 162 C158 162, 194 196, 198 268"
                fill={`url(#kv-sil-${variant})`}
                opacity="0.3"
              />
              <path
                d="M36 270 C40 190, 78 156, 120 156 C162 156, 200 190, 204 270"
                fill="none"
                stroke={`url(#kv-sil-${variant})`}
                strokeWidth="1.1"
                strokeDasharray="2 6"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center gap-2">
              <span className="font-heading text-2xl font-medium tracking-[0.22em] text-[#E8EEF9]/90">
                KV
              </span>
              <div className="h-px w-8 bg-[#54E5D0]/50" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#A0ADC2]">
                Add portrait image
              </span>
              <span className="rounded bg-[#09182B]/80 px-2 py-0.5 font-mono-tech text-[10px] text-[#54E5D0]/85 ring-1 ring-[#54E5D0]/15">
                public/images/portrait.jpg
              </span>
            </div>
          </div>
        )}

        {/* Delicate inner rim highlight */}
        {!isHero && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/5"
          />
        )}
      </div>
    </div>
  );
}
