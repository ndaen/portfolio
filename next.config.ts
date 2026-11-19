import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [
      // Cycle Calculator est devenue Prune : l'ancienne fiche reste joignable.
      { source: "/projets/cycle-calculator", destination: "/projets/prune", permanent: true },
    ];
  },
};

export default nextConfig;
