import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/PORTFOLIO",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
