import fs from "node:fs";
import path from "node:path";
import { SITE_CONFIG } from "@/config/site";

/**
 * Checks whether both generated portrait assets are available for rendering.
 */
export function hasPortraitAsset(): boolean {
  return [SITE_CONFIG.heroPortraitSrc, SITE_CONFIG.aboutPortraitSrc].every(
    (source) => {
      const relativePath = source.replace(/^\/+/, "");
      return fs.existsSync(path.join(process.cwd(), "public", relativePath));
    },
  );
}
