import type { NextConfig } from "next";

// GITHUB_PAGES=true : export statique pour GitHub Pages (site servi sous /MakHoM).
// Sinon : serveur Next.js classique (VPS).
// La page d'accueil est le fichier statique public/index.html, construit par propositions/construire.mjs.
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export",
    basePath: "/MakHoM",
    images: { unoptimized: true },
  }),
  // Serveur Next (VPS) : « / » sert public/index.html. Inutile en export statique,
  // où index.html est servi directement (et où les rewrites ne sont pas pris en charge).
  ...(!isGithubPages && {
    async rewrites() {
      return [{ source: "/", destination: "/index.html" }];
    },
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
