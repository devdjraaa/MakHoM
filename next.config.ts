import type { NextConfig } from "next";

// GITHUB_PAGES=true : export statique pour GitHub Pages (site servi sous /MakHoM).
// Sinon : serveur Next.js classique (VPS).
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export",
    basePath: "/MakHoM",
    images: { unoptimized: true },
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
