import { join } from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: { position: "top-right" },
  agentRules: false,
  experimental: { agentUpgrade: false },
  transpilePackages: ["@polaris-ds/ui"],
  turbopack: {
    root: join(import.meta.dirname, "../.."),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
