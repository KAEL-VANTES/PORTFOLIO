import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Kael Vantes",
  description:
    "Personal portfolio of Mohamed Cabdi (KAEL VANTES), a web developer and aspiring software engineer turning ideas into digital experiences.",
  keywords: [
    "KAEL VANTES",
    "Mohamed Cabdi",
    "Web Developer",
    "Aspiring Software Engineer",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: `${SITE_CONFIG.fullName} (${SITE_CONFIG.brandName})` }],
  openGraph: {
    title: `${SITE_CONFIG.brandName} — Turning Ideas Into Digital Experiences`,
    description:
      "I'm Mohamed Cabdi, a developer passionate about engineering digital experiences, solving problems, and transforming ambitious ideas into functional products.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#09182B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#09182B] text-[#E8EEF9] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-[#54E5D0] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#09182B]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
