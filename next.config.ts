import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ['deisishop.pw.deisi.ulusofona.pt'],
  },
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