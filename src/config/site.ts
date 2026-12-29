/**
 * Centralized portfolio configuration.
 *
 * Replace empty placeholder values with your real contact details and endpoints.
 * Do not commit private secrets to client-side config.
 */
export const BASE_PATH =
  process.env.NEXT_PUBLIC_GITHUB_PAGES === "true" ? "/PORTFOLIO" : "";

export function withBasePath(assetPath: string): string {
  if (
    assetPath.startsWith(BASE_PATH) ||
    assetPath.startsWith("http://") ||
    assetPath.startsWith("https://")
  ) {
    return assetPath;
  }

  return `${BASE_PATH}${assetPath.startsWith("/") ? assetPath : `/${assetPath}`}`;
}

export const SITE_CONFIG = {
  brandName: "KAEL VANTES",
  fullName: "Mohamed Cabdi",
  roleLabel: "KAEL VANTES / DEVELOPER",
  professionalTitle: "Full Stack Developer · Aspiring Software Engineer",
  siteUrl: "", // Optional: set your deployed domain, e.g. "https://kaelvantes.dev"
  heroPortraitSrc: "/images/hero-portrait-final.jpg",
  aboutPortraitSrc: "/images/about-portrait-new.png",
  portraitAlt: "Portrait of Mohamed Cabdi (Kael Vantes)",

  socials: {
    linkedinUrl: "https://www.linkedin.com/in/mohamet-cabdi-8160603b1/",
    githubUrl: "https://github.com/KAEL-VANTES",
    email: "kaelvantes@gmail.com",
    whatsappNumber: "252637705115",
  },

  /**
   * Optional form endpoint (e.g., Formspree, Web3Forms, or your own API route).
   * Form submission only activates once a real endpoint is configured here.
   */
  contactFormEndpoint: "",
} as const;

export type SocialKey = "linkedin" | "github" | "email" | "whatsapp";

export interface SocialItemConfig {
  key: SocialKey;
  label: string;
  href: string | null;
  configured: boolean;
  external: boolean;
  tooltip: string;
}

export function getSocialItems(): SocialItemConfig[] {
  const { linkedinUrl, githubUrl, email, whatsappNumber } = SITE_CONFIG.socials;
  const cleanDigits = whatsappNumber.replace(/\D/g, "");

  return [
    {
      key: "linkedin",
      label: "LinkedIn",
      href: linkedinUrl || null,
      configured: Boolean(linkedinUrl),
      external: true,
      tooltip: linkedinUrl ? "LinkedIn profile" : "LinkedIn URL not configured",
    },
    {
      key: "github",
      label: "GitHub",
      href: githubUrl || null,
      configured: Boolean(githubUrl),
      external: true,
      tooltip: githubUrl
        ? "GitHub profile"
        : "Configure GitHub URL in src/config/site.ts",
    },
    {
      key: "email",
      label: "Email",
      href: email ? `mailto:${email}` : null,
      configured: Boolean(email),
      external: false,
      tooltip: email || "Configure email address in src/config/site.ts",
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: cleanDigits ? `https://wa.me/${cleanDigits}` : null,
      configured: Boolean(cleanDigits),
      external: true,
      tooltip: cleanDigits
        ? "Message on WhatsApp"
        : "Configure WhatsApp number in src/config/site.ts",
    },
  ];
}

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
] as const;

export const FOOTER_NAV_LINKS = [
  ...NAV_LINKS,
  { label: "Contact", href: "#contact" },
] as const;
